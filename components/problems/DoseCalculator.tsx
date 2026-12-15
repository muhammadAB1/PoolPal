import { InfoCardLinks } from '@/components/problems/QuestionExtras';
import { colors } from '@/constants/theme';
import {
    blackAlgaeFields,
    calculatorCopy,
    calculatorResult,
    type CalcValues,
    type StepCalculator,
} from '@/data/problems/calculators';
import { volumeFromGallons, volumeInGallons } from '@/data/problems/engine';
import { infoCard, type InfoCard } from '@/data/problems/questionExtras';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

const labelCards = [infoCard('chemical-label')].filter((card): card is InfoCard => card !== null);

export type Option = { id: string; label: string };

/** An amount calculator in a treatment step: type the readings, read the amount to add. */
export default function DoseCalculator({ calc }: { calc: StepCalculator }) {
    const [open, setOpen] = useState(false);
    const [values, setValues] = useState<CalcValues>(calc.values);
    const copy = calculatorCopy(calc);
    const result = calculatorResult(calc, values);
    const set = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
    const hasAmount = !!result.amount || !!result.label;

    return (
        <View className="dose">
            <TouchableOpacity
                className="dose__toggle"
                activeOpacity={0.7}
                onPress={() => setOpen(!open)}
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
            >
                <View className="dose__icon">
                    <Ionicons name="calculator-outline" size={18} color={colors.brand.blueDark} />
                </View>
                <Text className="dose__title">{copy.summary}</Text>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.brand.navy} />
            </TouchableOpacity>

            {open ? (
                <View className="dose__body">
                    {copy.badge ? (
                        <View className="chip self-start">
                            <Text className="chip__label">{copy.badge}</Text>
                        </View>
                    ) : null}
                    {copy.intro ? <Text className="text-body font-jakarta text-sub">{copy.intro}</Text> : null}

                    {copy.needs.length ? (
                        <View className="gap-2">
                            {copy.needs.map((need) => (
                                <View key={need} className="flex-row items-start gap-2">
                                    <Ionicons name="checkmark-circle" size={16} color={colors.brand.blueDark} style={{ marginTop: 2 }} />
                                    <Text className="flex-1 text-body font-jakarta text-charcoal">{need}</Text>
                                </View>
                            ))}
                        </View>
                    ) : null}
                    {copy.labelCard && labelCards.length ? <InfoCardLinks cards={labelCards} /> : null}

                    {copy.productLabel ? (
                        <View className="gap-2">
                            <Text className="dose__caption">{copy.productLabel}</Text>
                            <RadioGroup options={copy.products} selected={values.product} onSelect={(id) => set('product', id)} />
                        </View>
                    ) : null}

                    {copy.fields.length ? (
                        <View className="dose__group">
                            {copy.fields.map((field, index) => (
                                <NumberRow
                                    key={field.key}
                                    label={field.label}
                                    unit={field.unit}
                                    value={values[field.key] ?? ''}
                                    locked={'locked' in field && !!field.locked}
                                    divided={index > 0}
                                    onChange={(value) => set(field.key, value)}
                                />
                            ))}
                        </View>
                    ) : null}

                    {calc.type === 'blackAlgae' ? <BlackAlgaeFields calc={calc} values={values} onChange={setValues} /> : null}

                    {hasAmount ? (
                        <View className="dose__result" accessibilityLiveRegion="polite">
                            {result.label ? <Text className="dose__result-label">{result.label}</Text> : null}
                            {result.amount ? <Text className="dose__result-amount">{result.amount}</Text> : null}
                            {result.details.map((line) => (
                                <Text key={line} className="dose__result-detail">
                                    {line}
                                </Text>
                            ))}
                        </View>
                    ) : result.details.length ? (
                        // Not enough to calculate yet: say what is missing, quietly.
                        <View className="dose__note" accessibilityLiveRegion="polite">
                            <Ionicons name="information-circle-outline" size={18} color={colors.text.sub} style={{ marginTop: 1 }} />
                            <View className="flex-1 gap-1">
                                {result.details.map((line) => (
                                    <Text key={line} className="text-body font-jakarta text-sub">
                                        {line}
                                    </Text>
                                ))}
                            </View>
                        </View>
                    ) : null}

                    {result.steps ? (
                        <View className="gap-2.5">
                            <Text className="text-body font-jakarta-bold text-brand-navy">{result.steps.title}</Text>
                            {result.steps.items.map((line, index) => (
                                <View key={line} className="flex-row items-start gap-2.5">
                                    <View className="dose__step-number">
                                        <Text className="text-tiny font-jakarta-extrabold text-brand-blue-dark">{index + 1}</Text>
                                    </View>
                                    <Text className="flex-1 text-body font-jakarta text-charcoal">{line}</Text>
                                </View>
                            ))}
                        </View>
                    ) : null}

                    {copy.footnote ? <Text className="text-small font-jakarta text-sub">{copy.footnote}</Text> : null}
                </View>
            ) : null}
        </View>
    );
}

/** Label dose, label volume and pool volume, each with its unit (black-algae-dose.js). */
function BlackAlgaeFields({
    calc,
    values,
    onChange,
}: {
    calc: StepCalculator;
    values: CalcValues;
    onChange: (update: (values: CalcValues) => CalcValues) => void;
}) {
    const labels = blackAlgaeFields(calc.settings);
    const set = (key: string, value: string) => onChange((current) => ({ ...current, [key]: value }));

    // Changing the pool unit converts the typed volume, as the sibling does.
    function setPoolUnit(unit: string) {
        onChange((current) => {
            const pool =
                current.pool && current.poolUnit ? String(volumeFromGallons(volumeInGallons(current.pool, current.poolUnit), unit)) : current.pool;
            return { ...current, pool, poolUnit: unit };
        });
    }

    const pairs: { key: string; label: string; unitKey: string; unitLabel: string; units: Option[]; onUnit: (id: string) => void }[] = [
        { key: 'amount', label: labels.amount, unitKey: 'amountUnit', unitLabel: labels.amountUnit, units: labels.amountUnits, onUnit: (id) => set('amountUnit', id) },
        { key: 'base', label: labels.base, unitKey: 'baseUnit', unitLabel: labels.baseUnit, units: labels.volumeUnits, onUnit: (id) => set('baseUnit', id) },
        { key: 'pool', label: labels.pool, unitKey: 'poolUnit', unitLabel: labels.poolUnit, units: labels.volumeUnits, onUnit: setPoolUnit },
    ];

    return (
        <>
            {pairs.map((pair) => (
                <View key={pair.key} className="gap-2">
                    <View className="dose__group">
                        <NumberRow label={pair.label} value={values[pair.key]} onChange={(value) => set(pair.key, value)} />
                    </View>
                    <Text className="dose__caption">{pair.unitLabel}</Text>
                    <UnitChips options={pair.units} selected={values[pair.unitKey]} onSelect={pair.onUnit} />
                </View>
            ))}
        </>
    );
}

/** One choice from a list of long names (products), as radio rows. */
export function RadioGroup({ options, selected, onSelect }: { options: Option[]; selected: string; onSelect: (id: string) => void }) {
    return (
        <View className="dose__group" accessibilityRole="radiogroup">
            {options.map((option, index) => {
                const active = option.id === selected;
                return (
                    <TouchableOpacity
                        key={option.id}
                        onPress={() => onSelect(option.id)}
                        activeOpacity={0.7}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: active }}
                        className={`dose__row ${index > 0 ? 'dose__row--divided' : ''} ${active ? 'bg-selection-bg' : ''}`}
                    >
                        <View className={`dose__radio ${active ? 'dose__radio--on' : ''}`}>
                            {active ? <View className="dose__radio-dot" /> : null}
                        </View>
                        <Text className={`flex-1 text-body ${active ? 'font-jakarta-bold text-brand-navy' : 'font-jakarta text-charcoal'}`}>
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

/** One choice from short names (units), as pills. */
function UnitChips({ options, selected, onSelect }: { options: Option[]; selected: string; onSelect: (id: string) => void }) {
    return (
        <View className="flex-row flex-wrap gap-2">
            {options.map((option) => {
                const active = option.id === selected;
                return (
                    <TouchableOpacity
                        key={option.id}
                        onPress={() => onSelect(option.id)}
                        activeOpacity={0.7}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: active }}
                        className={`justify-center min-h-11 px-4 rounded-full border ${active ? 'border-brand-blue-dark bg-selection-bg' : 'border-border-default bg-surface-white'}`}
                    >
                        <Text className={`text-small font-jakarta-bold ${active ? 'text-brand-navy' : 'text-sub'}`}>{option.label}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

/** A labelled number on the left, its value and unit on the right. */
export function NumberRow({
    label,
    unit,
    value,
    locked = false,
    divided = false,
    onChange,
}: {
    label: string;
    unit?: string;
    value: string;
    locked?: boolean;
    divided?: boolean;
    onChange: (value: string) => void;
}) {
    return (
        <View className={`dose__row ${divided ? 'dose__row--divided' : ''}`}>
            <Text className="dose__row-label">{label}</Text>
            {locked ? (
                <View className="flex-row items-center gap-1.5">
                    <Ionicons name="lock-closed" size={12} color={colors.text.sub} />
                    <Text className="text-body-lg font-jakarta-bold text-sub">{value || '—'}</Text>
                </View>
            ) : (
                <TextInput
                    value={value}
                    onChangeText={(text) => onChange(text.replace(',', '.'))}
                    keyboardType="decimal-pad"
                    maxLength={10}
                    placeholder="0"
                    placeholderTextColor={colors.text.faint}
                    accessibilityLabel={unit ? `${label} (${unit})` : label}
                    className="dose__input"
                    style={{ textAlign: 'right' }}
                />
            )}
            {unit ? <Text className="dose__unit">{unit}</Text> : null}
        </View>
    );
}
