import { useLocalSearchParams, useRouter } from 'expo-router';

import { PROFILE_PLACEHOLDER_SECTIONS } from '@/features/profile/data/profileMockData';
import { PlaceholderTabScreen } from '@/shared/components/PlaceholderTabScreen';

export default function ProfileSectionRoute() {
  const router = useRouter();
  const { section } = useLocalSearchParams<{ section: string }>();
  const key = Array.isArray(section) ? section[0] : (section ?? 'about');

  const meta =
    PROFILE_PLACEHOLDER_SECTIONS[key] ?? PROFILE_PLACEHOLDER_SECTIONS.about;

  return (
    <PlaceholderTabScreen
      title={meta.title}
      subtitle={meta.subtitle}
      iconName={meta.iconName}
      onBackPress={() =>
        router.canGoBack() ? router.back() : router.replace('/(tabs)/profile')
      }
    />
  );
}
