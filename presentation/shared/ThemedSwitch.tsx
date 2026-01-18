import { Platform, Pressable, Switch, View } from 'react-native';
import ThemedText from './ThemedText';
import { useThemeColor } from '@/hooks/use-theme-color';

interface Props {
    text?: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    className?: string;
}

const isAndroid = Platform.OS === 'android'

const ThemedSwitch = ({ text, value, onValueChange, className = "" } : Props) => {
    
    const switchActiveColor = useThemeColor({}, 'primary')

  return (
    <Pressable
        className={`flex mx-2 flex-row items-center justify-between active:opacity-50 ${className}`}
    >
        { text ? <ThemedText type='h2'> { text} </ThemedText> : <View />}
        <Switch 
            value={value}
            onValueChange={onValueChange}
            thumbColor={ isAndroid ? switchActiveColor : ''}
            trackColor={{
                false: 'grey',
                true: switchActiveColor
            }}
        />
    </Pressable>
  )
}

export default ThemedSwitch