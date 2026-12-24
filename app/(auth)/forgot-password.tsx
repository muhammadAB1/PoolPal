import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { icons } from '@/constants/images';
import { passwordResetClient } from '@/lib/Supabase';

const RESEND_SECONDS = 60;

/** Reset a forgotten password: enter the email, then the code from that email and a new password. */
export default function ForgotPasswordScreen() {
    const router = useRouter();
    const { t } = useTranslation();
    const params = useLocalSearchParams<{ email?: string }>();

    const [step, setStep] = useState<'email' | 'code' | 'done'>('email');
    const [email, setEmail] = useState(params.email ?? '');
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    // A code works only once, so if saving the password fails we don't check the code again.
    const [codeAccepted, setCodeAccepted] = useState(false);
    const [resendIn, setResendIn] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        if (resendIn === 0) return;
        const timer = setTimeout(() => setResendIn(resendIn - 1), 1000);
        return () => clearTimeout(timer);
    }, [resendIn]);

    const canSubmit = !submitting && (
        step === 'done' ||
        (step === 'email' && email.includes('@')) ||
        (step === 'code' && (codeAccepted || code.length >= 6) && password.length >= 6)
    );

    async function sendCode() {
        setErrorMessage(null);
        setSubmitting(true);
        const { error } = await passwordResetClient.auth.resetPasswordForEmail(email.trim());
        setSubmitting(false);

        if (error) {
            setErrorMessage(t('reset_error'));
            return;
        }

        setCode('');
        setCodeAccepted(false);
        setResendIn(RESEND_SECONDS);
        setStep('code');
    }

    async function changePassword() {
        setErrorMessage(null);
        setSubmitting(true);

        if (!codeAccepted) {
            const { error } = await passwordResetClient.auth.verifyOtp({ email: email.trim(), token: code, type: 'recovery' });
            if (error) {
                setSubmitting(false);
                setErrorMessage(t(error.code === 'otp_expired' ? 'reset_code_error' : 'reset_error'));
                return;
            }
            setCodeAccepted(true);
        }

        const { error } = await passwordResetClient.auth.updateUser({ password });
        if (error) {
            setSubmitting(false);
            setErrorMessage(t(error.code === 'same_password' ? 'reset_same_password' : 'reset_error'));
            return;
        }

        // Logs the account out on every device, in case someone else knew the old password.
        await passwordResetClient.auth.signOut();
        setSubmitting(false);
        setStep('done');
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <KeyboardAwareScrollView
                bottomOffset={24}
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 48 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View className="flex-1 px-5 pt-2">
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
                        onPress={() => router.back()}
                        activeOpacity={0.7}
                    >
                        <Image source={icons.backArrow} className="w-5 h-5" resizeMode="contain" />
                    </TouchableOpacity>

                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy mt-6 text-center">
                        {t(`reset_${step}_title`)}
                    </Text>
                    <Text className="text-body font-jakarta text-sub mt-2 text-center leading-relaxed">
                        {t(`reset_${step}_subtitle`, { email: email.trim() })}
                    </Text>

                    {step === 'email' ? (
                        <View className="mt-7">
                            <Text className="form-label">{t('signup_email')}</Text>
                            <TextInput
                                value={email}
                                onChangeText={setEmail}
                                placeholder={t('signup_email_placeholder')}
                                placeholderTextColor="#98A2B3"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                                autoComplete="email"
                                textContentType="emailAddress"
                                className="form-input"
                                editable={!submitting}
                            />
                        </View>
                    ) : null}

                    {step === 'code' ? (
                        <>
                            <View className="mt-7">
                                <Text className="form-label">{t('reset_code')}</Text>
                                <TextInput
                                    value={code}
                                    onChangeText={(value) => setCode(value.replace(/\D/g, ''))}
                                    keyboardType="number-pad"
                                    autoComplete="one-time-code"
                                    textContentType="oneTimeCode"
                                    maxLength={10}
                                    className="form-input"
                                    editable={!submitting && !codeAccepted}
                                />
                            </View>

                            <View className="mt-4">
                                <Text className="form-label">{t('reset_new_password')}</Text>
                                <TextInput
                                    value={password}
                                    onChangeText={setPassword}
                                    placeholder={t('signup_password_placeholder')}
                                    placeholderTextColor="#98A2B3"
                                    secureTextEntry
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    autoComplete="new-password"
                                    textContentType="newPassword"
                                    className="form-input"
                                    editable={!submitting}
                                />
                                <Text className="text-small font-jakarta text-faint mt-2">{t('signup_password_hint')}</Text>
                            </View>
                        </>
                    ) : null}

                    {errorMessage ? (
                        <Text className="text-body font-jakarta text-error mt-4">{errorMessage}</Text>
                    ) : null}

                    <TouchableOpacity
                        className={`btn mt-6 ${canSubmit ? 'btn--primary' : 'btn--disabled'}`}
                        onPress={step === 'email' ? sendCode : step === 'code' ? changePassword : () => router.back()}
                        disabled={!canSubmit}
                        activeOpacity={0.85}
                    >
                        <Text className="btn__label btn__label--primary">{t(`reset_${step}_button`)}</Text>
                    </TouchableOpacity>

                    {step === 'code' ? (
                        <TouchableOpacity
                            className="items-center py-4 mt-2"
                            onPress={sendCode}
                            disabled={submitting || resendIn > 0}
                            activeOpacity={0.75}
                        >
                            <Text className={`text-body font-jakarta-bold ${resendIn > 0 ? 'text-faint' : 'text-brand-blue'}`}>
                                {resendIn > 0 ? t('reset_resend_in', { seconds: resendIn }) : t('reset_resend')}
                            </Text>
                        </TouchableOpacity>
                    ) : null}
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}
