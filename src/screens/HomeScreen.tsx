import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';
import { IllustrationFemale,IllustrationMale, Water, YuvabeBottle, } from '../assets/waterbottle';

const AnimatedG = Animated.createAnimatedComponent(G);

const WIDTH = 98;
const HEIGHT = 352;

const WATER_TOP = 97;
const WATER_HEIGHT = 240;

export const HomeScreen = () => {
  const [level, setLevel] = useState(0.3);

  const fill = useSharedValue(level);

  useEffect(() => {
    fill.value = withTiming(level, { duration: 600 });
  }, [level]);

  const waterAnimatedProps = useAnimatedProps(() => ({
    transform: [
      {
        translateY: WATER_TOP + WATER_HEIGHT * (1 - fill.value),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Svg width={WIDTH} height={HEIGHT} viewBox="0 0 98 352">
        {/* CLIP PATH */}
        <Defs>
          <ClipPath id="bottleClip">
            <Path
              d="M96.395 340.041V97.527
           c-4.429-28.77-35.267-32.164-35.267-32.164
           H35.927
           S5.103 68.757.674 97.527
           v242.514
           s-.451 11.289 11.29 11.289
           H85.12
           c11.726 0 11.29-11.289 11.29-11.289
           h-.015Z"
            />
          </ClipPath>
        </Defs>

        {/* 1️⃣ Bottle base */}
        <YuvabeBottle />

        {/* 2️⃣ Water (animated) */}
        <G clipPath="url(#bottleClip)">
          <AnimatedG animatedProps={waterAnimatedProps}>
            <Water />
          </AnimatedG>
        </G>

        {/* 3️⃣ Bottle overlays */}
        <IllustrationFemale transform="translate(0 97)"/>
      </Svg>

      <View style={styles.buttons}>
        <Button title="Full Chittu" onPress={() => setLevel(1)} />
        <Button title="Half" onPress={() => setLevel(0.53)} />
        <Button title="Empty" onPress={() => setLevel(0)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'white',
  },
  buttons: {
    marginTop: 20,
    gap: 10,
  },
});
