import InfoModal from '@/components/InfoModal';
import { colors } from '@/constants/theme';
import type { testNote } from '@/data/problems/flow';
import type { EngineTest } from '@/data/problems/types';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity } from 'react-native';

type SavedTestButtonProps = {
    test: EngineTest;
    /** Why the test can't be used; the button turns grey and explains instead of linking. */
    note: ReturnType<typeof testNote>;
    onUse: () => void;
    small?: boolean;
};

/** "Use latest saved test", always shown when there is a test. A test that can't be used opens an in-app alert with its values. */
export default function SavedTestButton({ test, note, onUse, small = false }: SavedTestButtonProps) {
    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const { fc, tc, ph } = test.readings;
    const values = t('problems_test_note_values', {
        time: new Date(test.sampleAt).toLocaleString(i18n.language),
        fc: fc ?? '–',
        tc: tc ?? '–',
        ph: ph ?? '–',
    });

    return (
        <>
            <TouchableOpacity
                className={`btn gap-2 ${small ? 'btn--sm' : ''} ${note ? 'btn--disabled' : 'btn--primary'}`}
                activeOpacity={0.85}
                accessibilityRole="button"
                onPress={note ? () => setOpen(true) : onUse}
            >
                <Ionicons name={note ? 'information-circle' : 'checkmark-circle'} size={18} color={colors.surface.white} />
                <Text className="btn__label btn__label--primary">{t('problems_result_saved_test_use')}</Text>
            </TouchableOpacity>
            {note ? (
                <InfoModal
                    visible={open}
                    title={t('problems_test_note_title')}
                    message={`${t(`problems_test_note_${note}`)}\n\n${values}`}
                    onClose={() => setOpen(false)}
                />
            ) : null}
        </>
    );
}
