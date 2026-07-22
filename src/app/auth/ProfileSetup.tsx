import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
// import { supabase } from '../../services/superbase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';
import Heading from '../../components/atoms/heading';
import CustomButton from '../../components/atoms/customButton';

const AVATAR_BUCKET = 'avatars';

export default function ProfileSetup({ navigation }: any) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, spacing, borderRadius, typography } = theme;

  const userId = user?.id ?? '';
  const isOnboarding = false;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [fetching, setFetching] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const initial = (fullName || user?.name || user?.email || 'U')
    .charAt(0)
    .toUpperCase();
  const hasAvatar = avatarUrl.trim().length > 0;

  const closeScreen = () => {
    navigation.goBack();
  };
  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
      selectionLimit: 1,
    });

    const asset = result.assets?.[0];

    if (asset?.uri) {
      setAvatarUrl(asset.uri);
    }
  };

  const save = () => {
    navigation.replace('Tabs');
  };

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safe: { flex: 1, backgroundColor: colors.background },
        scroll: { flexGrow: 1 },
        inner: {
          paddingHorizontal: spacing.xl,
          paddingTop: spacing.xl,
          paddingBottom: spacing.xxxl,
        },

        topBar: {
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginBottom: spacing.lg,
        },
        closeBtn: {
          width: scale(36),
          height: scale(36),
          borderRadius: scale(18),
          backgroundColor: colors.inputBackground,
          justifyContent: 'center',
          alignItems: 'center',
        },
        closeText: { ...typography.h4, color: colors.textSecondary },

        // Avatar
        avatarSection: { alignItems: 'center', marginBottom: spacing.xxl },
        avatarCircle: {
          width: scale(96),
          height: scale(96),
          borderRadius: scale(48),
          backgroundColor: colors.primaryLight,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: spacing.sm,
          borderWidth: 3,
          borderColor: colors.primary,
          overflow: 'hidden',
        },
        avatarImage: {
          width: scale(96),
          height: scale(96),
        },
        avatarInitial: {
          fontSize: scale(38),
          fontWeight: '800',
          color: colors.primary,
        },
        avatarOverlay: {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.35)',
          justifyContent: 'center',
          alignItems: 'center',
        },
        avatarOverlayText: {
          fontSize: scale(10),
          fontWeight: '700',
          color: '#fff',
          textAlign: 'center',
        },
        avatarHint: {
          ...typography.caption,
          color: colors.primary,
          fontWeight: '600',
        },

        // Fields
        field: { marginBottom: spacing.lg },
        label: {
          ...typography.label,
          color: colors.textSecondary,
          marginBottom: spacing.xs,
        },
        input: {
          ...typography.body1,
          color: colors.textPrimary,
          backgroundColor: colors.inputBackground,
          borderWidth: 1.5,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          paddingHorizontal: scale(14),
          height: scale(50),
        },
        fieldHint: {
          ...typography.caption,
          color: colors.placeholder,
          marginTop: scale(4),
        },

        skipRow: { alignItems: 'center', marginTop: spacing.xl },
        skipLinkBold: {
          ...typography.body2,
          color: colors.primary,
          fontWeight: '600',
        },

        fetchingOverlay: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        },
      }),
    [colors, spacing, borderRadius, typography],
  );

  // Show spinner while fetching profile data
  if (fetching) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.fetchingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>
            {/* Close button */}
            <View style={styles.topBar}>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={closeScreen}
                disabled={saving || uploadingImage}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Avatar — tap to pick from gallery */}
            <View style={styles.avatarSection}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={pickImage}
                disabled={uploadingImage}
              >
                <View style={styles.avatarCircle}>
                  {hasAvatar ? (
                    <Image
                      source={{ uri: avatarUrl }}
                      style={styles.avatarImage}
                      onError={() => setAvatarUrl('')}
                    />
                  ) : (
                    <Text style={styles.avatarInitial}>{initial}</Text>
                  )}

                  {/* Overlay while uploading */}
                  {uploadingImage && (
                    <View style={styles.avatarOverlay}>
                      <ActivityIndicator size="small" color="#fff" />
                    </View>
                  )}

                  {/* Tap hint overlay on existing photo */}
                  {hasAvatar && !uploadingImage && (
                    <View style={styles.avatarOverlay}>
                      <Text style={styles.avatarOverlayText}>
                        Change{'\n'}Photo
                      </Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>

              <Text style={styles.avatarHint}>
                {uploadingImage ? 'Uploading...' : 'Tap to choose from gallery'}
              </Text>
            </View>

            <Heading variant="h2" align="center" mb={spacing.xxl}>
              {isOnboarding ? 'Set Up Your Profile' : 'Update Profile'}
            </Heading>

            {/* Full Name */}
            <View style={styles.field}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Your full name"
                placeholderTextColor={colors.placeholder}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            {/* Phone — country code + number */}
            <View style={[styles.field, { marginBottom: spacing.xxl }]}>
              <Text style={styles.label}>Phone Number (optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                placeholderTextColor={colors.placeholder}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                returnKeyType="done"
                onSubmitEditing={save}
              />
              <Text style={styles.fieldHint}>
                Include country code — e.g. +1, +91, +44
              </Text>
            </View>

            <CustomButton
              title={isOnboarding ? 'Save & Continue' : 'Save Changes'}
              onPress={save}
              loading={saving}
              disabled={uploadingImage}
            />

            {isOnboarding && (
              <View style={styles.skipRow}>
                <TouchableOpacity onPress={closeScreen} disabled={saving}>
                  <Text style={styles.skipLinkBold}>Skip for now</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
