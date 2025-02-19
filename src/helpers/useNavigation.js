import { useRouter } from 'vue-router';

export function useNavigation() {
    const router = useRouter();

    const navigateTo = (section) => {
        router.push({ hash: `#${section}` });
    };

    return {
        toMain: () => navigateTo('main'),
        toAbout: () => navigateTo('about'),
        toServices: () => navigateTo('services'),
        toContacts: () => navigateTo('contacts')
    };
}
