import {
    Badge,
    PrimaryButton,
    ProductCard,
    SecondaryButton,
    SectionHeader
} from '@/components/flower-shop-components';
import { StoreMap } from '@/components/store-map';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';
import { localizationService, t } from '@/services/localization.service';
import { notificationService } from '@/services/notification.service';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { fetchFeaturedProducts } from '@/store/slices/productsSlice';
import { setLanguage } from '@/store/slices/userSlice';
import { createHomeStyles } from '@/styles/home.styles';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Alert, ScrollView, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const theme = useTheme();
  const styles = createHomeStyles(theme);
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);
  const user = useAppSelector((state) => state.user);
  const products = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
  }, [dispatch]);

  const handleAddToCart = (product: { id: string; name: string; price: number; image?: string }) => {
    dispatch(addToCart(product));
    const existingItem = cart.items.find(item => item.id === product.id);
    const newItemCount = existingItem ? cart.itemCount + 1 : cart.itemCount + 1;
    Alert.alert('Added to Cart', `${product.name} added to cart!\n\nTotal items: ${newItemCount}\nTotal: $${(cart.total + product.price).toFixed(2)}`);
  };

  const handleNotification = async () => {
    const granted = await notificationService.requestPermissions();
    if (granted) {
      await notificationService.notifyOrderPlaced('ORD-' + Date.now());
      Alert.alert('✅ Notification sent!', 'Check your notifications');
    }
  };

  const toggleLanguage = () => {
    const newLang = user.preferences.language === 'en' ? 'es' : 'en';
    localizationService.setLocale(newLang);
    dispatch(setLanguage(newLang));
    Alert.alert('Language Changed', `Now using ${newLang.toUpperCase()}\n\n${t('app.welcome')}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <ThemedText style={styles.headerText}>🌸 Flower Shop</ThemedText>
            <ThemedText style={styles.headerSubtext}>
              Fresh blooms delivered to your door
            </ThemedText>
          </View>
          
          <TouchableOpacity
            style={styles.userIconButton}
            onPress={() => router.push('/user')}
          >
            <Image
              source={require('@/assets/images/User.svg')}
              style={{ width: 28, height: 28 }}
              contentFit="contain"
              tintColor="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ThemedView style={styles.content}>
        <View style={styles.section}>
          <SectionHeader 
            title="Welcome to Your Shop" 
            action="Customize"
            onActionPress={() => alert('Customize pressed!')}
          />
          
          <ThemedView style={styles.infoCard}>
            <ThemedText style={styles.infoText}>
              Your Flower Shop now has a beautiful, consistent design system! 
              Check out THEME_GUIDE.md for complete documentation on using colors, 
              spacing, typography, and pre-built components.
            </ThemedText>
          </ThemedView>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Quick Actions" />
          
          {cart.items.length > 0 && (
            <ThemedView style={styles.infoCard}>
              <ThemedText style={styles.infoText}>
                🛍️ Cart: {cart.itemCount} items | Total: ${cart.total.toFixed(2)}
              </ThemedText>
            </ThemedView>
          )}
          
          <View style={styles.buttonContainer}>
            <SecondaryButton onPress={handleNotification}>
              🔔 Test Notification
            </SecondaryButton>
            <SecondaryButton onPress={toggleLanguage}>
              🌍 Language: {user.preferences.language.toUpperCase()}
            </SecondaryButton>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Action Buttons" />
          <View style={styles.buttonContainer}>
            <PrimaryButton size="large" onPress={() => alert('Shop Now!')}>
              🛍️ Shop Now
            </PrimaryButton>
            <SecondaryButton onPress={() => alert('View Collection')}>
              Browse Collection
            </SecondaryButton>
            <PrimaryButton size="small" onPress={() => alert('Small button')}>
              Small Button
            </PrimaryButton>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Status Badges" />
          <View style={styles.badgeContainer}>
            <Badge label="New Arrival" variant="primary" />
            <Badge label="In Stock" variant="success" />
            <Badge label="Limited" variant="warning" />
            <Badge label="Sale" variant="error" />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader 
            title="Featured Bouquets" 
            action="See All"
            onActionPress={() => alert('See all products')}
          />
          
          {products.loading ? (
            <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginVertical: 20 }} />
          ) : products.error ? (
            <ThemedText style={{ textAlign: 'center', color: 'red' }}>{products.error}</ThemedText>
          ) : (
            <View style={styles.grid}>
              {products.filteredItems.slice(0, 3).map((product) => (
                <ProductCard
                  key={product.id}
                  title={`${product.image} ${product.name}`}
                  price={`$${product.price.toFixed(2)}`}
                  discount={product.originalPrice ? `$${product.originalPrice.toFixed(2)}` : undefined}
                  onPress={() => handleAddToCart({ 
                    id: product.id, 
                    name: product.name, 
                    price: product.price, 
                    image: product.image 
                  })}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <StoreMap />
        </View>
      </ThemedView>
    </ScrollView>
  );
}
