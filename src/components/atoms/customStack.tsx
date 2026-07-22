import React from 'react';
import { View, ViewStyle } from 'react-native';

interface Props {
  children: React.ReactNode;
  gap?: number;
  style?: ViewStyle;
}

const CustomStack = ({ children, gap = 12, style }: Props) => {
  return (
    <View style={style}>
      {React.Children.map(children, (child, index) => (
        <View style={{ marginBottom: index === React.Children.count(children) - 1 ? 0 : gap }}>
          {child}
        </View>
      ))}
    </View>
  );
};

export default CustomStack;