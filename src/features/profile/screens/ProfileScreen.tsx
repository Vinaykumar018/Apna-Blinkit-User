import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { AddressSelectionModal } from '@/features/checkout/components/AddressSelectionModal';
import { GuestProfileCard } from '@/features/profile/components/GuestProfileCard';
import { ProfileCard } from '@/features/profile/components/ProfileCard';
import { ProfileMenuRow } from '@/features/profile/components/ProfileMenuRow';
import {
  EditProfileModal,
  GuestLoginModal,
  LanguageSelectionModal,
  LogoutConfirmModal,
} from '@/features/profile/components/ProfileModals';
import { useProfileData } from '@/features/profile/hooks/useProfileData';
import { PageHeader } from '@/shared/components/PageHeader';

export function ProfileScreen() {
  const router = useRouter();
  const {
    profile,
    isLoggedIn,
    language,
    copy,
    notificationsEnabled,
    addresses,
    selectedAddressId,
    isEditModalVisible,
    setIsEditModalVisible,
    isAddressModalVisible,
    setIsAddressModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    isLogoutModalVisible,
    setIsLogoutModalVisible,
    isAuthModalVisible,
    setIsAuthModalVisible,
    handleUpdateProfile,
    handleAddAddress,
    handleSelectAddress,
    handleSelectLanguage,
    handleToggleNotifications,
    handleConfirmLogout,
    handleMockLogin,
    handleAvatarPress,
  } = useProfileData();

  const titleFont =
    language === 'hi'
      ? theme.typography.fonts.hindiBold
      : theme.typography.fonts.bold;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title={copy.headerTitle}
        subtitle={
          language === 'hi'
            ? 'खाता और डिलीवरी प्राथमिकताएँ'
            : 'Manage your account & preferences'
        }
        iconName="person-outline"
        showNotifications
        showCart
        language={language}
      />

      <View style={styles.sheet}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {isLoggedIn ? (
            <ProfileCard
              profile={profile}
              editLabel={copy.editProfile}
              totalOrdersCount={12}
              totalOrdersLabel={copy.totalOrders}
              savedStoresCount={8}
              savedStoresLabel={copy.savedStores}
              language={language}
              onEditPress={() => setIsEditModalVisible(true)}
              onAvatarPress={handleAvatarPress}
              onOrdersPress={() => router.push('/(tabs)/orders')}
              onSavedStoresPress={() =>
                router.push({ pathname: '/profile/[section]', params: { section: 'saved' } })
              }
            />
          ) : (
            <GuestProfileCard
              title={copy.guestTitle}
              subtitle={copy.guestSubtitle}
              ctaLabel={copy.loginRegisterCta}
              language={language}
              onLoginPress={() => router.push('/auth/welcome')}
            />
          )}

          <View style={styles.menuCard}>
            <ProfileMenuRow
              icon="location-outline"
              title={copy.myAddresses}
              language={language}
              onPress={() =>
                isLoggedIn
                  ? setIsAddressModalVisible(true)
                  : setIsAuthModalVisible(true)
              }
            />
            <ProfileMenuRow
              icon="wallet-outline"
              title={copy.paymentMethods}
              language={language}
              onPress={() =>
                router.push({
                  pathname: '/profile/[section]',
                  params: { section: 'payments' },
                })
              }
            />
            <ProfileMenuRow
              icon="heart-outline"
              title={copy.savedItems}
              language={language}
              isLast
              onPress={() =>
                router.push({ pathname: '/profile/[section]', params: { section: 'saved' } })
              }
            />
          </View>

          <View style={styles.menuCard}>
            <ProfileMenuRow
              icon="pricetag-outline"
              title={copy.offersCoupons}
              language={language}
              onPress={() =>
                router.push({
                  pathname: '/profile/[section]',
                  params: { section: 'offers' },
                })
              }
            />
            <ProfileMenuRow
              icon="notifications-outline"
              title={copy.notifications}
              language={language}
              isLast
              onPress={() => handleToggleNotifications(!notificationsEnabled)}
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={handleToggleNotifications}
                  trackColor={{ false: '#D1D5DB', true: theme.colors.primary }}
                  thumbColor={theme.colors.surface}
                />
              }
            />
          </View>

          <View style={styles.menuCard}>
            <ProfileMenuRow
              icon="help-circle-outline"
              title={copy.helpSupport}
              language={language}
              onPress={() =>
                router.push({
                  pathname: '/profile/[section]',
                  params: { section: 'support' },
                })
              }
            />
            <ProfileMenuRow
              icon="information-circle-outline"
              title={copy.aboutApp}
              language={language}
              isLast
              onPress={() =>
                router.push({ pathname: '/profile/[section]', params: { section: 'about' } })
              }
            />
          </View>

          {isLoggedIn ? (
            <Pressable
              onPress={() => setIsLogoutModalVisible(true)}
              style={({ pressed }) => [styles.logoutBtn, pressed && styles.logoutPressed]}
            >
              <Ionicons name="log-out-outline" size={19} color={theme.colors.error} />
              <Text style={[styles.logoutText, { fontFamily: titleFont }]}>
                {copy.logout}
              </Text>
            </Pressable>
          ) : null}
        </ScrollView>
      </View>

      <EditProfileModal
        visible={isEditModalVisible}
        profile={profile}
        onSave={handleUpdateProfile}
        onClose={() => setIsEditModalVisible(false)}
      />

      <AddressSelectionModal
        visible={isAddressModalVisible}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onSelectAddress={handleSelectAddress}
        onAddAddress={handleAddAddress}
        onClose={() => setIsAddressModalVisible(false)}
      />

      <LanguageSelectionModal
        visible={isLanguageModalVisible}
        selectedLanguage={language}
        onSelect={handleSelectLanguage}
        onClose={() => setIsLanguageModalVisible(false)}
      />

      <LogoutConfirmModal
        visible={isLogoutModalVisible}
        onCancel={() => setIsLogoutModalVisible(false)}
        onConfirm={handleConfirmLogout}
      />

      <GuestLoginModal
        visible={isAuthModalVisible}
        onLogin={handleMockLogin}
        onClose={() => setIsAuthModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 12,
    paddingBottom: theme.spacing.lg,
    gap: 12,
  },
  menuCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    overflow: 'hidden',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.surface,
    borderWidth: 1.2,
    borderColor: '#FCA5A5',
    borderRadius: theme.radius.md + 2,
    paddingVertical: 13,
    marginTop: 2,
  },
  logoutPressed: {
    opacity: 0.85,
  },
  logoutText: {
    color: theme.colors.error,
    fontSize: 14.5,
  },
});
