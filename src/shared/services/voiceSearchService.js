import { Platform, NativeModules } from 'react-native';

const { VoiceSearchModule } = NativeModules;

/**
 * Starts the native Android Voice Recognition via custom Native Module.
 * @returns {Promise<string|null>} The transcribed text or null if failed/cancelled.
 */
export const startVoiceSearch = async () => {
    if (Platform.OS !== 'android') {
        console.warn('Voice search is only supported on Android.');
        return null;
    }

    if (!VoiceSearchModule) {
        console.error('VoiceSearchModule is not registered. Please rebuild the app.');
        return null;
    }

    try {
        console.log("Voice Search: Starting native module...");
        const text = await VoiceSearchModule.startSpeech();

        if (text) {
            console.log("Voice Search Native Result:", text);
        } else {
            console.log("Voice Search: No text returned");
        }

        return text;
    } catch (err) {
        console.error('Voice Search Native Module Error:', err);
        return null;
    }
};
