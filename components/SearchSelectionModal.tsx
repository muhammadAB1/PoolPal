import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
    FlatList,
    Modal,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    type ScrollViewProps,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Lets the list scroll to the last item while the keyboard is open. */
const renderKeyboardAwareScroll = (props: ScrollViewProps) => <KeyboardAwareScrollView {...props} />;

export type SearchSelectionItem = {
    id: string;
    label: string;
    leading?: string;
};

type SearchSelectionModalProps = {
    visible: boolean;
    title: string;
    placeholder: string;
    items: SearchSelectionItem[];
    selectedId?: string | null;
    onClose: () => void;
    onSelect: (item: SearchSelectionItem) => void;
    onQueryChange?: (query: string) => void;
    closeLabel?: string;
    emptyLabel?: string;
};

export default function SearchSelectionModal({
    visible,
    title,
    placeholder,
    items,
    selectedId,
    onClose,
    onSelect,
    onQueryChange,
    closeLabel = 'Close',
    emptyLabel,
}: SearchSelectionModalProps) {
    const [query, setQuery] = useState('');

    const filtered = useMemo(() => {
        if (onQueryChange) return items;
        const needle = query.trim().toLocaleLowerCase();
        if (!needle) return items;
        return items.filter((item) => item.label.toLocaleLowerCase().includes(needle));
    }, [items, onQueryChange, query]);

    function handleQueryChange(value: string) {
        setQuery(value);
        onQueryChange?.(value);
    }

    function close() {
        setQuery('');
        onQueryChange?.('');
        onClose();
    }

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <View className="flex-1">
                    <View className="flex-row items-center justify-between px-5 pt-2 pb-3 border-b border-border-default">
                        <Text className="text-h2 font-jakarta-extrabold text-brand-navy flex-1 pr-4">{title}</Text>
                        <TouchableOpacity
                            onPress={close}
                            className="w-10 h-10 rounded-full bg-surface-bg items-center justify-center"
                            accessibilityRole="button"
                            accessibilityLabel={closeLabel}
                        >
                            <Ionicons name="close" size={22} color={colors.brand.navy} />
                        </TouchableOpacity>
                    </View>

                    <View className="px-5 pt-4 pb-2">
                        <View className="form-input flex-row items-center gap-2">
                            <Ionicons name="search" size={19} color="#667085" />
                            <TextInput
                                value={query}
                                onChangeText={handleQueryChange}
                                placeholder={placeholder}
                                placeholderTextColor="#98A2B3"
                                autoCorrect={false}
                                autoCapitalize="none"
                                className="flex-1 p-0 text-body font-jakarta text-charcoal"
                            />
                        </View>
                    </View>

                    <FlatList
                        style={{ flex: 1 }}
                        data={filtered}
                        initialNumToRender={12}
                        maxToRenderPerBatch={12}
                        windowSize={5}
                        ListEmptyComponent={emptyLabel ? (
                            <Text className="text-body font-jakarta text-sub text-center py-8">{emptyLabel}</Text>
                        ) : null}
                        keyExtractor={(item) => item.id}
                        // Scrolling keeps the keyboard open; picking an item closes the popup.
                        keyboardShouldPersistTaps="handled"
                        renderScrollComponent={renderKeyboardAwareScroll}
                        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
                        renderItem={({ item }) => {
                            const selected = item.id === selectedId;
                            return (
                                <TouchableOpacity
                                    onPress={() => {
                                        onSelect(item);
                                        close();
                                    }}
                                    activeOpacity={0.76}
                                    className={`min-h-14 flex-row items-center px-3.5 py-3 border-b border-border-default ${selected ? 'bg-surface-mint' : 'bg-surface-white'}`}
                                    accessibilityRole="button"
                                    accessibilityState={{ selected }}
                                >
                                    {item.leading ? <Text className="text-[22px] mr-3">{item.leading}</Text> : null}
                                    <Text className={`flex-1 text-body font-jakarta ${selected ? 'font-jakarta-bold text-brand-navy' : 'text-charcoal'}`}>
                                        {item.label}
                                    </Text>
                                    {selected ? <Ionicons name="checkmark-circle" size={22} color={colors.brand.blue} /> : null}
                                </TouchableOpacity>
                            );
                        }}
                    />
                </View>
            </SafeAreaView>
        </Modal>
    );
}