import { NumberRow, RadioGroup } from '@/components/problems/DoseCalculator';
import { Collapsible } from '@/components/problems/FilterCareGuide';
import ProblemInputs from '@/components/problems/ProblemInputs';
import { colors } from '@/constants/theme';
import { toCelsius } from '@/data/problems/engine';
import { applyPostWaitSample, getStep, saveChlorineWait, type chlorineWaitState } from '@/data/problems/flow';
import { getStepInputs, initialValues } from '@/data/problems/inputs';
import {
    restartFlood,
    saveContactRecord,
    saveFloodForm,
    saveRecoveryPlan,
    saveSaltObservations,
    type FormField,
    type FormSave,
    type RecoveryForm as RecoveryFormData,
    type StepForm,
} from '@/data/problems/plan';
import type { EngineContext, ProblemCase, TypedValues } from '@/data/problems/types';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

/*
 * The forms some treatment steps show (visible-view.js plan): the disinfection record,
 * the 28-hour flood treatment, the written cleanup plan and the optional salt details.
 * Nothing here is saved to the database yet; the case lives in ProblemsProvider.
 */

type CaseProps = {
    problemCase: ProblemCase;
    context: EngineContext;
    onChange: (problemCase: ProblemCase) => void;
};

/** "Record the disinfection period" on the incident-contact step. */
export function ContactForm({ form, problemCase, context, onChange }: CaseProps & { form: Extract<StepForm, { type: 'contact' }> }) {
    const { t, i18n } = useTranslation();
    const { values, set, toggle } = useFormValues();

    function save() {
        return apply(saveContactRecord(problemCase, context, withTimes(values, form.fields), i18n.language), onChange);
    }

    return (
        <View className="step-form">
            <View className="gap-1">
                <Text className="step-form__heading">
                    {t(form.raccoon ? 'problems_contact_raccoon_title' : 'problems_contact_title')}
                </Text>
                {form.raccoon ? null : <Text className="step-form__text">{t('problems_contact_intro')}</Text>}
            </View>

            <FieldGroup fields={form.fields} values={values} set={set} />

            {form.raccoon ? (
                <>
                    <CheckRow label={t('problems_contact_raccoon_confirmed')} checked={values.contactConfirmed === 'on'} onPress={toggle('contactConfirmed')} />
                    <CheckRow label={t('problems_contact_raccoon_filter')} checked={values.contactFilter === 'on'} onPress={toggle('contactFilter')} />
                </>
            ) : (
                <>
                    <CheckRow
                        label={t(
                            form.scope === 'sewage'
                                ? 'problems_contact_equipment_sewage'
                                : form.scope === 'animal'
                                    ? 'problems_contact_equipment_animal'
                                    : 'problems_contact_equipment',
                        )}
                        checked={values.contactEquipment === 'on'}
                        onPress={toggle('contactEquipment')}
                    />
                    <CheckRow
                        label={`${t('problems_contact_confirmed', { fc: form.fc })}${form.warmWater ? t('problems_contact_confirmed_warm') : ''}`}
                        checked={values.contactConfirmed === 'on'}
                        onPress={toggle('contactConfirmed')}
                    />
                </>
            )}

            <FormButton label={t(form.raccoon ? 'problems_contact_raccoon_save' : 'problems_contact_save')} onPress={save} />
        </View>
    );
}

/** The fields each flood form sends (flood-care.js floodTreatmentForm: three separate forms). */
const FLOOD_FIELDS = {
    start: ['contactStartFC', 'contactPH', 'contactCYA', 'contactTempF', 'contactTempC', 'floodDebris', 'floodSafe', 'contactEquipment'],
    check: ['checkFC', 'checkPH', 'checkTempF', 'checkTempC', 'checkFlow', 'flowEvidence'],
    finish: ['contactEndFC', 'contactEndPH', 'contactEndTempF', 'contactEndTempC', 'contactConfirmed'],
};

const FLOOD_MINUTES = 28 * 60;

/** The 28-hour flood treatment: confirm and start, record water checks, then confirm the full period. */
export function FloodForm({ form, problemCase, context, onChange }: CaseProps & { form: Extract<StepForm, { type: 'flood' }> }) {
    const { t, i18n } = useTranslation();
    const { values, set, toggle, setValues } = useFormValues();
    const now = useMinuteClock(!!form.start);
    const { start, useCelsius } = form;
    const unit = useCelsius ? '°C' : '°F';
    const temperature = (key: string) => `${key}${useCelsius ? 'C' : 'F'}`;

    function save(kind: keyof typeof FLOOD_FIELDS) {
        const sent = Object.fromEntries(FLOOD_FIELDS[kind].filter((name) => values[name]).map((name) => [name, values[name]]));
        const result = saveFloodForm(problemCase, context, kind, sent, i18n.language);
        if (result.next) setValues({});
        return apply(result, onChange);
    }

    function restart() {
        setValues({});
        onChange(restartFlood(problemCase));
    }

    const interruption = form.interruptedAt ? (
        <Text className="step-form__text">
            {t('problems_flood_interrupted', { time: new Date(form.interruptedAt).toLocaleString(i18n.language) })}
        </Text>
    ) : null;

    if (!start) {
        return (
            <View className="step-form">
                {interruption}
                <Text className="step-form__heading">{t('problems_flood_start_title')}</Text>
                <FieldGroup
                    fields={[
                        { name: 'contactStartFC', labelKey: 'problems_flood_start_fc', unit: 'ppm' },
                        { name: 'contactPH', labelKey: 'problems_flood_start_ph', unit: 'pH' },
                        { name: 'contactCYA', labelKey: 'problems_flood_start_cya', unit: 'ppm' },
                        { name: temperature('contactTemp'), labelKey: 'problems_flood_temp', unit },
                    ]}
                    values={values}
                    set={set}
                />
                <CheckRow label={t('problems_flood_debris')} checked={values.floodDebris === 'on'} onPress={toggle('floodDebris')} />
                <CheckRow label={t('problems_flood_safe')} checked={values.floodSafe === 'on'} onPress={toggle('floodSafe')} />
                <CheckRow label={t('problems_flood_equipment')} checked={values.contactEquipment === 'on'} onPress={toggle('contactEquipment')} />
                <FormButton label={t('problems_flood_start_save')} onPress={() => save('start')} />
            </View>
        );
    }

    const elapsed = Math.max(0, Math.floor((now - Date.parse(start.contactStart)) / 60000));
    const remaining = Math.max(0, FLOOD_MINUTES - elapsed);
    const checks = start.checks ?? [];

    return (
        <View className="step-form">
            {interruption}

            {/* The clock only shows time; finishing still needs the end readings (flood-care.js refreshFloodCountdown). */}
            <View className="dose__result" accessibilityLiveRegion="polite">
                <Text className="dose__result-label">{t('problems_flood_running')}</Text>
                {start.flowReview ? (
                    <Text className="dose__result-detail">{t('problems_flood_unconfirmed')}</Text>
                ) : remaining > 0 ? (
                    <>
                        <Text className="dose__result-detail">{t('problems_flood_remaining')}</Text>
                        <Text className="dose__result-amount">
                            {t('problems_flood_remaining_value', { hours: Math.floor(remaining / 60), minutes: remaining % 60 })}
                        </Text>
                    </>
                ) : (
                    <Text className="dose__result-detail">{t('problems_flood_passed')}</Text>
                )}
            </View>
            <Text className="step-form__text">{t('problems_flood_keep_testing')}</Text>

            <Text className="step-form__heading mt-2">{t('problems_flood_check_title')}</Text>
            <FieldGroup
                fields={[
                    { name: 'checkFC', labelKey: 'problems_flood_fc', unit: 'ppm' },
                    { name: 'checkPH', labelKey: 'problems_flood_ph', unit: 'pH' },
                    { name: temperature('checkTemp'), labelKey: 'problems_flood_temp', unit },
                ]}
                values={values}
                set={set}
            />
            <Text className="step-form__label">{t('problems_flood_flow')}</Text>
            <RadioGroup
                options={['continuous', 'stopped', 'unknown'].map((id) => ({ id, label: t(`problems_flood_flow_${id}`) }))}
                selected={values.checkFlow ?? ''}
                onSelect={set('checkFlow')}
            />
            {start.flowReview ? (
                <CheckRow label={t('problems_flood_flow_evidence')} checked={values.flowEvidence === 'on'} onPress={toggle('flowEvidence')} />
            ) : null}
            <FormButton secondary label={t('problems_flood_check_save')} onPress={() => save('check')} />

            {checks.length > 0 ? (
                <Collapsible title={t('problems_flood_checks_saved', { count: checks.length })} icon="list-outline">
                    {checks.map((check) => (
                        <Text key={check.at} className="step-form__text">
                            {new Date(check.at).toLocaleString(i18n.language)}: {check.fc} ppm FC · pH {check.ph} ·{' '}
                            {useCelsius ? toCelsius(check.temp).toFixed(1) : check.temp} {unit}
                        </Text>
                    ))}
                </Collapsible>
            ) : null}

            <Text className="step-form__heading mt-2">{t('problems_flood_finish_title')}</Text>
            <FieldGroup
                fields={[
                    { name: 'contactEndFC', labelKey: 'problems_contact_end_fc', unit: 'ppm' },
                    { name: 'contactEndPH', labelKey: 'problems_contact_end_ph', unit: 'pH' },
                    { name: temperature('contactEndTemp'), labelKey: 'problems_flood_end_temp', unit },
                ]}
                values={values}
                set={set}
            />
            <CheckRow label={t('problems_flood_finish_confirmed')} checked={values.contactConfirmed === 'on'} onPress={toggle('contactConfirmed')} />
            <FormButton label={t('problems_flood_finish_save')} onPress={() => save('finish')} />

            <TouchableOpacity onPress={restart} activeOpacity={0.7} accessibilityRole="button" className="self-start justify-center min-h-11">
                <Text className="text-body font-jakarta-bold text-brand-navy underline">{t('problems_flood_restart')}</Text>
            </TouchableOpacity>
        </View>
    );
}

/** "Save cleanup plan": who gave the plan, what it calls for, and the safety confirmations. */
export function RecoveryForm({ recovery, problemCase, context, onChange }: CaseProps & { recovery: RecoveryFormData }) {
    const { t, i18n } = useTranslation();
    const { values, set, toggle } = useFormValues(recovery.values);
    const [saved, setSaved] = useState(false);
    const methods = ['complete', ...(recovery.allowTimed ? ['timed'] : []), ...(recovery.allowDrain ? ['drain'] : [])];

    function save() {
        const result = saveRecoveryPlan(problemCase, context, values, i18n.language);
        setSaved(!!result.next);
        return apply(result, onChange);
    }

    return (
        <View className="step-form">
            <View>
                <Text className="step-form__label">{t('problems_recovery_authority')}</Text>
                <TextInput
                    value={values.recoveryAuthority ?? ''}
                    onChangeText={set('recoveryAuthority')}
                    maxLength={160}
                    autoCorrect={false}
                    placeholderTextColor={colors.text.faint}
                    className="mt-2 form-input"
                />
            </View>

            <View>
                <Text className="step-form__label mb-2">{t('problems_recovery_method')}</Text>
                <RadioGroup
                    options={methods.map((id) => ({ id, label: t(`problems_recovery_${id}`) }))}
                    selected={values.recoveryMethod ?? ''}
                    onSelect={set('recoveryMethod')}
                />
            </View>

            {recovery.allowTimed ? (
                <FieldGroup
                    fields={[
                        { name: 'recoveryChlorine', labelKey: 'problems_recovery_chlorine', unit: 'ppm' },
                        { name: 'recoveryHours', labelKey: 'problems_recovery_hours', unit: t('problems_recovery_hours_unit') },
                    ]}
                    values={values}
                    set={set}
                />
            ) : null}

            {recovery.allowTimed || recovery.allowDrain ? (
                <CheckRow label={t('problems_recovery_waste')} checked={values.recoveryWaste === 'on'} onPress={toggle('recoveryWaste')} />
            ) : null}
            <CheckRow label={t('problems_recovery_safe')} checked={values.recoverySafe === 'on'} onPress={toggle('recoverySafe')} />
            <CheckRow label={t('problems_recovery_confirmed')} checked={values.recoveryConfirmed === 'on'} onPress={toggle('recoveryConfirmed')} />

            {saved ? <FormNote tone="success" text={t('problems_recovery_saved')} /> : null}
            <FormButton label={t('problems_recovery_save')} onPress={save} />
        </View>
    );
}

/** "Save your salt system details (optional)" on salt plans. A new message can reopen the salt questions. */
export function SaltObservationsForm({
    problemCase,
    context,
    onChange,
    onReopenQuestions,
}: CaseProps & { onReopenQuestions: (problemCase: ProblemCase) => void }) {
    const { t, i18n } = useTranslation();
    const [values, setValues] = useState<TypedValues>(() => initialValues('saltAlert', problemCase, context));
    const [saved, setSaved] = useState(false);
    const inputs = getStepInputs('saltAlert', [], values, problemCase.answers.details ?? {}, i18n.language, t);

    function save() {
        const next = saveSaltObservations(problemCase, values);
        if (getStep(next, context).type === 'question') return onReopenQuestions(next);
        onChange(next);
        setSaved(true);
    }

    return (
        <Collapsible title={t('problems_salt_obs_title')} icon="create-outline" boxed>
            <ProblemInputs
                inputs={inputs}
                values={values}
                onChange={(changes) => {
                    setSaved(false);
                    setValues((current) => ({ ...current, ...changes }));
                }}
            />
            {saved ? <FormNote tone="success" text={t('problems_salt_obs_saved')} /> : null}
            <FormButton secondary label={t('problems_salt_obs_save')} onPress={save} />
        </Collapsible>
    );
}

/**
 * "Product waiting time" on a high-chlorine result, and the saved test taken after it
 * (visible-view.js testHandoff; app.js submitChlorineWait and usePostWaitTest).
 */
export function ChlorineWaitForm({
    problemCase,
    wait,
    onChange,
}: {
    problemCase: ProblemCase;
    wait: NonNullable<ReturnType<typeof chlorineWaitState>>;
    onChange: (problemCase: ProblemCase) => void;
}) {
    const { t, i18n } = useTranslation();
    const { values, set, toggle } = useFormValues({ waitUntil: wait.until ? toStamp(new Date(wait.until)) : '' });
    const time = (ms: number) =>
        new Date(ms).toLocaleString(i18n.language, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const sample = wait.sample;

    return (
        <View className="mt-4">
            <Collapsible title={t('problems_wait_title')} icon="hourglass-outline" startOpen={wait.remaining > 0}>
                {wait.until && wait.remaining > 0 ? (
                    <Text className="step-form__text">{t('problems_wait_remaining', { time: time(wait.until), count: wait.remaining })}</Text>
                ) : null}
                <View className="dose__group">
                    <TimeRow label={t('problems_wait_label')} value={values.waitUntil ?? ''} divided={false} future onChange={set('waitUntil')} />
                </View>
                <FormButton
                    secondary
                    label={t('problems_wait_save')}
                    onPress={() => {
                        const next = saveChlorineWait(problemCase, values.waitUntil ?? '');
                        if (!next) return t('problems_wait_error');
                        onChange(next);
                    }}
                />
            </Collapsible>

            {sample ? (
                <View className="border-t border-border-default pt-3 gap-3">
                    <CheckRow
                        label={t('problems_wait_sample', { time: time(Date.parse(sample.sampleAt)) })}
                        checked={values.postWait === 'on'}
                        onPress={toggle('postWait')}
                    />
                    <FormButton
                        secondary
                        label={t('problems_wait_use_saved')}
                        onPress={() => {
                            if (values.postWait !== 'on') return t('problems_wait_sample_error');
                            onChange(applyPostWaitSample(problemCase, sample));
                        }}
                    />
                </View>
            ) : null}
        </View>
    );
}

// ─── Small pieces shared by the forms ───────────────────────────────────

function useFormValues(initial: TypedValues = {}) {
    const [values, setValues] = useState<TypedValues>(initial);
    const set = (name: string) => (value: string) => setValues((current) => ({ ...current, [name]: value }));
    const toggle = (name: string) => () => setValues((current) => ({ ...current, [name]: current[name] === 'on' ? '' : 'on' }));
    return { values, set, toggle, setValues };
}

/** Passes on the new case when there is one, and returns the error for the button to show. */
function apply(result: FormSave, onChange: (problemCase: ProblemCase) => void) {
    if (result.next) onChange(result.next);
    return result.error;
}

/** Re-renders once a minute while a countdown is showing. */
export function useMinuteClock(running: boolean) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        if (!running) return;
        const timer = setInterval(() => setNow(Date.now()), 60000);
        return () => clearInterval(timer);
    }, [running]);
    return now;
}

const pad = (value: number) => String(value).padStart(2, '0');

/** A local time as "YYYY-MM-DD HH:MM", the way the form keeps it. */
function toStamp(date: Date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Times are kept as "YYYY-MM-DD HH:MM"; the engine reads them as local "YYYY-MM-DDTHH:MM". */
function withTimes(values: TypedValues, fields: FormField[]): TypedValues {
    const next = { ...values };
    for (const field of fields) if (field.time && next[field.name]) next[field.name] = next[field.name].trim().replace(/\s+/, 'T');
    return next;
}

/** Times and measured values in one bordered group, one row each. */
function FieldGroup({ fields, values, set }: { fields: FormField[]; values: TypedValues; set: (name: string) => (value: string) => void }) {
    const { t } = useTranslation();
    return (
        <View className="dose__group">
            {fields.map((field, index) =>
                field.time ? (
                    <TimeRow
                        key={field.name}
                        label={t(field.labelKey)}
                        value={values[field.name] ?? ''}
                        divided={index > 0}
                        onChange={set(field.name)}
                    />
                ) : (
                    <NumberRow
                        key={field.name}
                        label={t(field.labelKey)}
                        unit={field.unit}
                        value={values[field.name] ?? ''}
                        divided={index > 0}
                        onChange={set(field.name)}
                    />
                ),
            )}
        </View>
    );
}

/**
 * A past date and time from the phone's own picker (the sibling uses a datetime-local input).
 * Android opens the date dialog, then the time dialog; iOS shows the calendar under the row.
 * `future` also allows later times, such as when a product's wait ends.
 */
function TimeRow({
    label,
    value,
    divided,
    future = false,
    onChange,
}: {
    label: string;
    value: string;
    divided: boolean;
    future?: boolean;
    onChange: (value: string) => void;
}) {
    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const date = value ? new Date(value.replace(' ', 'T')) : new Date();
    const shown = value
        ? `${date.toLocaleDateString(i18n.language, { day: 'numeric', month: 'short', year: 'numeric' })}, ${date.toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' })}`
        : t('problems_form_time_choose');

    function pick() {
        if (Platform.OS !== 'android') return setOpen(!open);
        DateTimePickerAndroid.open({
            value: date,
            mode: 'date',
            maximumDate: future ? undefined : new Date(),
            onChange: (event, day) => {
                if (event.type !== 'set' || !day) return;
                DateTimePickerAndroid.open({
                    value: day,
                    mode: 'time',
                    onChange: (timeEvent, time) => timeEvent.type === 'set' && time && onChange(toStamp(time)),
                });
            },
        });
    }

    return (
        <View className={`step-form__time ${divided ? 'dose__row--divided' : ''}`}>
            <Text className="dose__row-label">{label}</Text>
            <View className="flex-row items-center gap-2">
                <TouchableOpacity
                    onPress={pick}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel={`${label}: ${shown}`}
                    className="step-form__time-input"
                >
                    <Ionicons name="calendar-outline" size={18} color={value ? colors.brand.navy : colors.text.faint} />
                    <Text className={value ? 'step-form__time-value' : 'step-form__time-empty'}>{shown}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        setOpen(false);
                        onChange(toStamp(new Date()));
                    }}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    className="step-form__now"
                >
                    <Ionicons name="time-outline" size={16} color={colors.brand.blueDark} />
                    <Text className="step-form__now-label">{t('problems_form_now')}</Text>
                </TouchableOpacity>
            </View>
            {open && Platform.OS === 'ios' ? (
                <View>
                    <DateTimePicker
                        value={date}
                        mode="datetime"
                        display="inline"
                        maximumDate={future ? undefined : new Date()}
                        locale={i18n.language}
                        accentColor={colors.brand.blueDark}
                        onChange={(_event, picked) => picked && onChange(toStamp(picked))}
                    />
                    <TouchableOpacity onPress={() => setOpen(false)} activeOpacity={0.7} className="self-end justify-center min-h-11 px-2">
                        <Text className="text-body font-jakarta-bold text-brand-navy">{t('problems_form_done')}</Text>
                    </TouchableOpacity>
                </View>
            ) : null}
        </View>
    );
}

function CheckRow({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
            className="step-form__check"
        >
            <Ionicons name={checked ? 'checkbox' : 'square-outline'} size={24} color={colors.brand.blueDark} />
            <Text className="step-form__check-label">{label}</Text>
        </TouchableOpacity>
    );
}

function FormNote({ tone, text }: { tone: 'error' | 'success'; text: string }) {
    const error = tone === 'error';
    return (
        <View className={`step-form__note ${error ? 'step-form__note--error' : 'step-form__note--success'}`} accessibilityLiveRegion="polite">
            <Ionicons
                name={error ? 'alert-circle' : 'checkmark-circle'}
                size={20}
                color={error ? colors.status.error : colors.status.success}
            />
            <Text className="step-form__check-label">{text}</Text>
        </View>
    );
}

/** Saves with a short spinner. An error shows above it again on every try, and the button shakes. */
function FormButton({ label, onPress, secondary = false }: { label: string; onPress: () => string | void; secondary?: boolean }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string>();
    const shift = useSharedValue(0);
    const fade = useSharedValue(1);
    const shake = useAnimatedStyle(() => ({ transform: [{ translateX: shift.value }] }));
    const flash = useAnimatedStyle(() => ({ opacity: fade.value }));

    function press() {
        setBusy(true);
        // A short pause so the spinner is seen; the save itself is instant.
        setTimeout(() => {
            const text = onPress() || undefined;
            setBusy(false);
            setError(text);
            if (!text) return;
            // Flash the message in place (no layout change, so the screen doesn't jump), then shake the button.
            fade.value = withSequence(withTiming(0, { duration: 0 }), withTiming(1, { duration: 250 }));
            shift.value = withSequence(withTiming(-8, { duration: 50 }), withRepeat(withTiming(8, { duration: 100 }), 3, true), withTiming(0, { duration: 50 }));
        }, 400);
    }

    return (
        <>
            {error ? (
                <Animated.View style={flash}>
                    <FormNote tone="error" text={error} />
                </Animated.View>
            ) : null}
            <Animated.View style={shake}>
                <TouchableOpacity
                    className={`btn ${secondary ? 'btn--secondary' : 'btn--primary'}`}
                    activeOpacity={secondary ? 0.6 : 0.85}
                    accessibilityRole="button"
                    accessibilityState={{ busy }}
                    disabled={busy}
                    onPress={press}
                >
                    {busy ? (
                        <ActivityIndicator color={secondary ? colors.brand.navy : colors.surface.white} />
                    ) : (
                        <Text className={`btn__label ${secondary ? 'btn__label--secondary' : 'btn__label--primary'}`}>{label}</Text>
                    )}
                </TouchableOpacity>
            </Animated.View>
        </>
    );
}
