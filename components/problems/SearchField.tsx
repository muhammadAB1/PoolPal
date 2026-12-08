import { searchInputOptions } from '@/data/problems/engine';
import type { SearchOption } from '@/data/problems/types';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

type SearchFieldProps = {
    label: string;
    hint?: string;
    /** Typed text. */
    value: string;
    options: SearchOption[];
    /** Called with the text and the picked suggestion id ('' for typed text). */
    onChange: (text: string, id: string) => void;
};

/** Text box with matching suggestions. The person can pick one or keep their own text. */
export default function SearchField({ label, hint, value, options, onChange }: SearchFieldProps) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const matches = open ? searchInputOptions(options, value) : [];
    const typed = value.trim();

    function pick(text: string, id: string) {
        onChange(text, id);
        setOpen(false);
    }

    return (
        <View>
            <Text className="text-body-lg font-jakarta-bold text-charcoal">{label}</Text>
            {hint ? <Text className="mt-0.5 text-body font-jakarta text-sub">{hint}</Text> : null}

            <TextInput
                value={value}
                onChangeText={(text) => {
                    // Typing a listed name in full (e.g. "Florida") counts as picking it.
                    const exact = options.find((option) => option.label.toLowerCase() === text.trim().toLowerCase());
                    onChange(text, exact?.id ?? '');
                    setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                maxLength={160}
                autoCorrect={false}
                autoCapitalize="none"
                placeholderTextColor="#A0A9B7"
                placeholder={t('problems_search_placeholder')}
                className="mt-2 form-input"
            />

            {open && (matches.length > 0 || typed) ? (
                <View className="mt-1 card overflow-hidden">
                    {matches.map((option) => (
                        <TouchableOpacity
                            key={option.id}
                            onPress={() => pick(option.label, option.id)}
                            activeOpacity={0.7}
                            className="px-4 py-3 border-b border-border-default"
                        >
                            <Text className="text-body font-jakarta-semibold text-charcoal">{option.label}</Text>
                            {option.detail ? (
                                <Text className="mt-0.5 text-small font-jakarta text-sub">{option.detail}</Text>
                            ) : null}
                        </TouchableOpacity>
                    ))}
                    {typed ? (
                        <TouchableOpacity onPress={() => pick(value, '')} activeOpacity={0.7} className="px-4 py-3">
                            <Text className="text-body font-jakarta-semibold text-brand-blue">
                                {t('problems_search_use_text', { text: typed })}
                            </Text>
                        </TouchableOpacity>
                    ) : null}
                </View>
            ) : null}
        </View>
    );
}
