import SearchField from '@/components/problems/SearchField';
import type { StepInputs } from '@/data/problems/inputs';
import type { TypedValues } from '@/data/problems/types';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type ProblemInputsProps = {
    inputs: StepInputs;
    values: TypedValues;
    onChange: (changes: TypedValues) => void;
};

/** Typed fields of a question screen: location, heater message or salt system details. */
export default function ProblemInputs({ inputs, values, onChange }: ProblemInputsProps) {
    const { t } = useTranslation();
    const { fields, sourceOptions, sourceLabelKey, note } = inputs;

    if (fields.length === 0 && !note) return null;

    return (
        <View className="gap-4">
            {fields.map((field) => (
                <SearchField
                    key={field.textName}
                    label={t(field.labelKey)}
                    hint={field.hintKey ? t(field.hintKey) : undefined}
                    value={values[field.textName] ?? ''}
                    options={field.options}
                    onChange={(text, id) => onChange({ [field.textName]: text, [field.idName]: id })}
                />
            ))}

            {sourceOptions && sourceLabelKey ? (
                <View>
                    <Text className="text-body-lg font-jakarta-bold text-charcoal">{t(sourceLabelKey)}</Text>
                    <View className="mt-2 flex-row flex-wrap gap-2">
                        {sourceOptions.map((option) => {
                            const selected = values.source === option.id;
                            return (
                                <TouchableOpacity
                                    key={option.id}
                                    onPress={() => onChange({ source: selected ? '' : option.id })}
                                    activeOpacity={0.8}
                                    className={`rounded-full border-[1.5px] px-3.5 py-2 ${selected
                                        ? 'bg-surface-soft-aqua border-brand-aqua'
                                        : 'bg-surface-white border-border-default'
                                        }`}
                                >
                                    <Text className="text-body font-jakarta-semibold text-charcoal">{t(option.labelKey)}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            ) : null}

            {note ? <Text className="text-body font-jakarta text-sub">{note}</Text> : null}
        </View>
    );
}
