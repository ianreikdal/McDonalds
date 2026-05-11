import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Menu: {
    type: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==========================
// DADOS MOCKADOS
// ==========================

const products = [
  {
    id: 1,
    name: 'McOferta Média Big Mac Duplo',
    description:
      'Quatro hambúrgueres (100% carne bovina), alface americana...',
    price: 'R$ 39,90',
  },
  {
    id: 2,
    name: 'Novo Brabo Melt Onion Rings',
    description:
      'Dois hambúrgueres de carne 100% bovina, maionese...',
    price: 'R$ 41,50',
  },
  {
    id: 3,
    name: 'McCrispy Chicken Elite',
    description:
      'Composto por pão tipo brioche com batata, molho...',
    price: 'R$ 39,90',
  },
  {
    id: 4,
    name: 'Duplo Cheddar McMelt',
    description:
      'Dois hambúrgueres (100% carne bovina), molho...',
    price: 'R$ 36,20',
  },
];

// ==========================
// HOME
// ==========================

function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      <View style={styles.logoContainer}>
        <View style={styles.logoBox}>
          <Text style={styles.logoM}>M</Text>
        </View>

        <Text style={styles.storeName}>FSW Donald’s</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Seja bem-vindo!</Text>

        <Text style={styles.subtitle}>
          Escolha como prefere aproveitar sua refeição.{'\n'}
          Estamos aqui para oferecer praticidade e{'\n'}
          sabor em cada detalhe!
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.card}
          onPress={() =>
            navigation.navigate('Menu', {
              type: 'Para comer aqui',
            })
          }>
          <Text style={styles.emoji}>🍔</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Para comer aqui</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.card}
          onPress={() =>
            navigation.navigate('Menu', {
              type: 'Para levar',
            })
          }>
          <Text style={styles.emoji}>🥡</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Para levar</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==========================
// MENU
// ==========================

function MenuScreen({ navigation, route }: any) {
  const orderType = route.params?.type;

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER IMAGE */}
        <View>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop',
            }}
            style={styles.headerImage}
          />

          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 18 }}>‹</Text>
          </TouchableOpacity>

          {/* STORE CARD */}
          <View style={styles.storeCard}>
            <View style={styles.storeTop}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={styles.smallLogo}>
                  <Text style={styles.smallLogoText}>M</Text>
                </View>

                <View>
                  <Text style={styles.menuStoreTitle}>FSW Donald’s</Text>

                  <Text style={styles.menuStoreSubtitle}>
                    Fast Food • {orderType}
                  </Text>
                </View>
              </View>

              <View style={styles.ratingBox}>
                <Text style={{ color: '#F4B400' }}>★</Text>
                <Text style={{ marginLeft: 4 }}>5.0</Text>
              </View>
            </View>

            <Text style={styles.openText}>🟢 Aberto</Text>

            {/* CATEGORIES */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginTop: 24 }}>
              <View style={styles.categoriesRow}>
                <View style={styles.activeCategory}>
                  <Text style={styles.activeCategoryText}>
                    Lançamentos
                  </Text>
                </View>

                {['Lanches', 'Fritas', 'Bebidas', 'Sobremesas'].map(item => (
                  <View key={item} style={styles.category}>
                    <Text style={styles.categoryText}>{item}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>

        {/* PRODUCTS */}
        <View style={styles.productsContainer}>
          <Text style={styles.sectionTitle}>Lançamentos</Text>

          {products.map(product => (
            <View key={product.id} style={styles.productCard}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.productTitle}>{product.name}</Text>

                <Text style={styles.productDescription}>
                  {product.description}
                </Text>

                <Text style={styles.productPrice}>{product.price}</Text>
              </View>

              <Image
                source={{
                  uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/4f0b0f95-b68d-4d3f-9f95-4c1f9d87df50/202306061507_4T0Q_i.png',
                }}
                style={styles.productImage}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ==========================
// APP
// ==========================

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Home" component={HomeScreen} />

        <Stack.Screen name="Menu" component={MenuScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================
// STYLES
// ==========================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
  },

  logoContainer: {
    marginTop: 60,
    alignItems: 'center',
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#D52B1E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoM: {
    color: '#FFC72C',
    fontSize: 42,
    fontWeight: '700',
  },

  storeName: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },

  textContainer: {
    marginTop: 100,
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },

  subtitle: {
    textAlign: 'center',
    color: '#8A8A8A',
    fontSize: 15,
    lineHeight: 22,
  },

  cardsContainer: {
    flexDirection: 'row',
    marginTop: 80,
    gap: 20,
  },

  card: {
    width: 150,
    height: 180,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 18,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 22,
  },

  emoji: {
    fontSize: 60,
  },

  button: {
    width: '88%',
    backgroundColor: '#F2F2F2',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },

  // MENU SCREEN

  headerImage: {
    width: '100%',
    height: 260,
  },

  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  storeCard: {
    backgroundColor: '#FFF',
    marginTop: -25,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 18,
  },

  storeTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  smallLogo: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#D52B1E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  smallLogoText: {
    color: '#FFC72C',
    fontSize: 26,
    fontWeight: 'bold',
  },

  menuStoreTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },

  menuStoreSubtitle: {
    color: '#999',
    marginTop: 2,
  },

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },

  openText: {
    color: '#14AE5C',
    marginTop: 16,
    fontWeight: '600',
  },

  categoriesRow: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 10,
  },

  activeCategory: {
    backgroundColor: '#F5B223',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },

  activeCategoryText: {
    color: '#FFF',
    fontWeight: '700',
  },

  category: {
    backgroundColor: '#F4F4F4',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },

  categoryText: {
    color: '#777',
  },

  productsContainer: {
    padding: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 18,
  },

  productCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
  },

  productTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },

  productDescription: {
    color: '#8A8A8A',
    fontSize: 14,
    lineHeight: 20,
  },

  productPrice: {
    marginTop: 14,
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },

  productImage: {
    width: 110,
    height: 110,
    borderRadius: 14,
  },
});