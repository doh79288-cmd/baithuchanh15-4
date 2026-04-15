import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Ionicons, FontAwesome, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  
  const exploreProducts = [
    { id: '1', image: require('../../assets/images/ec012ef5ca2e3c7dfc671b6ad1a73190c866c506.jpg') },
    { id: '2', image: require('../../assets/images/2f1f32ca1c55b7eced1e5474c344ee611eef886f.jpg') },
    { id: '3', image: require('../../assets/images/5b618cdec72d19880cf9e8aeb73ab70e0060159c.jpg') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingText}>Hello 👋</Text>
            <Text style={styles.nameText}>Christie Doe</Text>
          </View>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/150?u=christie' }} 
            style={styles.avatar} 
          />
        </View>

        {/* Insights Title */}
        <Text style={styles.sectionTitle}>Your Insights</Text>

        {/* Insights Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.gridRow}>
            <TouchableOpacity style={[styles.insightCard, styles.activeCard]} onPress={() => navigation.navigate('Scan')}>
              <View style={[styles.iconContainer, { backgroundColor: '#E8E8FF' }]}>
                <View style={{ width: 32, height: 32, justifyContent: 'center', alignItems: 'center' }}>
                  <View style={{ width: 26, height: 22, borderWidth: 2.5, borderColor: '#6C5CE7', borderRadius: 6 }} />
                  <View style={{ position: 'absolute', width: 34, height: 2.5, backgroundColor: '#6C5CE7', borderRadius: 2 }} />
                </View>
              </View>
              <Text style={styles.cardTitle}>Scan new</Text>
              <Text style={styles.cardSubtitle}>Scanned 483</Text>
            </TouchableOpacity>

            <View style={styles.insightCard}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFF3E0' }]}>
                <FontAwesome name="exclamation-triangle" size={32} color="#FFB74D" />
              </View>
              <Text style={styles.cardTitle}>Counterfeits</Text>
              <Text style={styles.cardSubtitle}>Counterfeited 32</Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={styles.insightCard}>
              <View style={[styles.iconContainer, { backgroundColor: '#E1F9F6' }]}>
                <Ionicons name="checkmark-circle" size={36} color="#4FD1C5" />
              </View>
              <Text style={styles.cardTitle}>Success</Text>
              <Text style={styles.cardSubtitle}>Checkouts 8</Text>
            </View>

            <View style={styles.insightCard}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                <Feather name="calendar" size={32} color="#42A5F5" />
              </View>
              <Text style={styles.cardTitle}>Directory</Text>
              <Text style={styles.cardSubtitle}>History 26</Text>
            </View>
          </View>
        </View>

        {/* Explore More Header */}
        <View style={styles.exploreHeader}>
          <Text style={styles.sectionTitle}>Explore More</Text>
          <TouchableOpacity>
            <Ionicons name="arrow-forward" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Explore More Horizontal List */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.exploreList}
        >
          {exploreProducts.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image source={item.image} style={styles.productImage} />
            </View>
          ))}
        </ScrollView>
        
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 20,
    marginBottom: 30,
  },
  greetingText: { fontSize: 24, fontWeight: '700', color: '#000' },
  nameText: { fontSize: 16, color: '#666', marginTop: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#000', marginHorizontal: 24 },
  gridContainer: { paddingHorizontal: 20, marginTop: 20, marginBottom: 32 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  insightCard: {
    backgroundColor: '#F8F9FA',
    width: '47%',
    borderRadius: 24,
    padding: 20,
    alignItems: 'flex-start',
  },
  activeCard: {
    borderWidth: 2,
    borderColor: '#3182CE',
    backgroundColor: '#FFF',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 4 },
  cardSubtitle: { fontSize: 12, color: '#A0AEC0' },
  exploreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 24,
    marginBottom: 16,
  },
  exploreList: { paddingHorizontal: 24, gap: 15 },
  productCard: {
    width: 140,
    height: 160,
    backgroundColor: '#EEE',
    borderRadius: 20,
    overflow: 'hidden',
  },
  productImage: { width: '100%', height: '100%', resizeMode: 'cover' },
});