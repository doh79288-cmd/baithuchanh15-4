import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';

import { getCart, updateCartItemQuantity } from '../utils/cartStorage';

const ORANGE_JUICE_IMAGE = require('../../assets/images/product-orange-juice.png');
const MILK_IMAGE = require('../../assets/images/product-milk-bottle.png');
const AMBER_BOTTLE_IMAGE = require('../../assets/images/product-amber-bottle.png');

const PREVIEW_CART_ITEMS = [
  {
    id: 'juice_01',
    brand: "Lauren's",
    name: 'Orange Juice',
    price: 149,
    quantity: 1,
    imageKey: 'orange_juice',
  },
  {
    id: 'milk_01',
    brand: "Baskin's",
    name: 'Skimmed Milk',
    price: 129,
    quantity: 1,
    imageKey: 'milk',
    badge: 'summer',
  },
  {
    id: 'amber_01',
    brand: "Marley's",
    name: 'Aloe Vera Lotion',
    price: 1249,
    quantity: 1,
    imageKey: 'amber',
  },
];

function ProductArtwork({ item }) {
  const source =
    item.imageKey === 'milk'
      ? MILK_IMAGE
      : item.imageKey === 'amber'
        ? AMBER_BOTTLE_IMAGE
        : ORANGE_JUICE_IMAGE;

  const imageStyle =
    item.imageKey === 'milk'
      ? styles.milkImage
      : item.imageKey === 'amber'
        ? styles.amberImage
        : styles.juiceImage;

  return <Image source={source} style={[styles.productImage, imageStyle]} resizeMode="cover" />;
}

function QuantityPill({ quantity, onDecrease, onIncrease, disabled }) {
  return (
    <View style={styles.quantityPill}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.quantityHit}
        onPress={onDecrease}
        disabled={disabled}
      >
        <Text style={styles.quantityAction}>−</Text>
      </TouchableOpacity>

      <Text style={styles.quantityValue}>{quantity}</Text>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.quantityHit}
        onPress={onIncrease}
        disabled={disabled}
      >
        <Text style={styles.quantityAction}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

function CartItemCard({ item, editable, onDecrease, onIncrease }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.thumbWrap}>
        <ProductArtwork item={item} />
      </View>

      <View style={styles.itemTextBlock}>
        <Text style={styles.itemBrand}>{item.brand}</Text>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₹ {item.price}</Text>
      </View>

      <View style={styles.itemRightBlock}>
        {item.badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.badge}</Text>
          </View>
        ) : (
          <View style={styles.badgeSpacer} />
        )}

        <QuantityPill
          quantity={item.quantity}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
          disabled={!editable}
        />
      </View>
    </View>
  );
}

export default function CartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState([]);

  const loadCartData = async () => {
    const items = await getCart();
    setCartItems(items);
  };

  useFocusEffect(
    useCallback(() => {
      loadCartData();
    }, [])
  );

  const handleQuantityChange = async (id, currentQty, amount) => {
    const newQty = currentQty + amount;
    const updatedCart = await updateCartItemQuantity(id, newQty);
    setCartItems(updatedCart);
  };

  const hasRealItems = cartItems.length > 0;

  const displayItems = useMemo(() => {
    if (!hasRealItems) {
      return PREVIEW_CART_ITEMS;
    }

    const normalizedItems = cartItems.map((item) => ({
      ...item,
      imageKey:
        item.id === 'milk_01'
          ? 'milk'
          : item.id === 'amber_01'
            ? 'amber'
            : 'orange_juice',
      quantity: item.quantity ?? 1,
    }));

    const realIds = new Set(normalizedItems.map((item) => item.id));
    const previewOnly = PREVIEW_CART_ITEMS.filter((item) => !realIds.has(item.id)).map((item) => ({
      ...item,
      isPreviewOnly: true,
    }));

    return [...normalizedItems, ...previewOnly];
  }, [cartItems, hasRealItems]);

  const totalAmount = useMemo(() => {
    return displayItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [displayItems]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.inner}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={19} color="#F39A66" />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Your Cart 👍🏻</Text>

        <FlatList
          data={displayItems}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <CartItemCard
              item={item}
              editable={hasRealItems && !item.isPreviewOnly}
              onDecrease={() => handleQuantityChange(item.id, item.quantity, -1)}
              onIncrease={() => handleQuantityChange(item.id, item.quantity, 1)}
            />
          )}
          ListFooterComponent={
            <View style={styles.footerBlock}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>₹ {totalAmount}</Text>
              </View>

              <TouchableOpacity activeOpacity={0.92} style={styles.checkoutButton}>
                <Text style={styles.checkoutText}>Proceed to checkout</Text>
              </TouchableOpacity>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF' 
  },
  inner: { 
    flex: 1, 
    paddingHorizontal: 20, 
    paddingTop: 8 
  },
  headerRow: { 
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40, 
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF3EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 24,
    fontSize: 26, 
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  listContent: { 
    paddingTop: 20, 
    paddingBottom: 120, 
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24, 
    padding: 14,
    marginBottom: 16,
  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F1F5',
  },
  thumbWrap: {
    width: 70, 
    height: 70,
    borderRadius: 20,
    backgroundColor: '#F8F9FB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  productImage: { 
    width: '100%', 
    height: '100%' 
  },
  itemTextBlock: { 
    flex: 1, 
    marginLeft: 16, 
    justifyContent: 'center' 
  },
  itemBrand: { 
    fontSize: 11, 
    fontWeight: '600',
    color: '#BDBDBD', 
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2 
  },
  itemName: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#2D2D2D',
    marginBottom: 8
  },
  itemPrice: { 
    fontSize: 16, 
    fontWeight: '800', 
    color: '#F39A66' 
  },
  itemRightBlock: { 
    alignItems: 'flex-end', 
    justifyContent: 'space-between',
    height: 70, 
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#E8EFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#4A80FF',
    textTransform: 'uppercase',
  },
  badgeSpacer: { 
    height: 20 
  },
  quantityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FB',
    borderRadius: 12,
    paddingHorizontal: 4,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#EDEDF2',
  },
  quantityHit: { 
    width: 28, 
    height: 28, 
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  quantityAction: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#F39A66' 
  },
  quantityValue: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: '#2D2D2D',
    marginHorizontal: 12,
  },
  footerBlock: { 
    marginTop: 20,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#F1F1F5',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  totalLabel: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#7D7D7D' 
  },
  totalValue: { 
    fontSize: 24, 
    fontWeight: '800', 
    color: '#1A1A1A' 
  },
  checkoutButton: {
    height: 58, 
    borderRadius: 20,
    backgroundColor: '#F39A66',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F39A66',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  checkoutText: { 
    fontSize: 17, 
    fontWeight: '700', 
    color: '#FFFFFF' 
  },
});