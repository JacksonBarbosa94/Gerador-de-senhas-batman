import React from 'react';
import { View,Text,Image } from 'react-native';

import { styles } from './BatLogoStyles';
import BatLogoImage from '../../assets/bat-logo.png';

export function BatLogo() {
  return (
    <View>
      <Text style={styles.title}>BAT PASS GENERATION</Text>
      <Image 
      source={BatLogoImage}
      style={{
        resizeMode: 'contain',
        height: 180,
      }}
      />
    </View>
  );
}