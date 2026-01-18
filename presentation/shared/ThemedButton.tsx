import { ReactNode } from 'react';
import { View, Text, Pressable, PressableProps } from 'react-native'

interface Props extends PressableProps {
    className?: string;
    children: ReactNode;
}

const ThemedButton = ({
    className,
    children,
    ...rest
} : Props) => {
  return (
    <Pressable 
        className={`${className ? className : ''} bg-light-primary dark:bg-dark-primary items-center rounded-xl px-6 py-2 active:opacity-60`} 
        {...rest}
    >
        <Text className=' text-white text-2xl'>{children}</Text>
    </Pressable>
  )
}

export default ThemedButton