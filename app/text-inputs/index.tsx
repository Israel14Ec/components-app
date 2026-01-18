import ThemedCard from '@/presentation/shared/ThemedCard';
import ThemedText from '@/presentation/shared/ThemedText';
import ThemedTextInput from '@/presentation/shared/ThemedTextInput';
import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput } from 'react-native';

const isIos = Platform.OS === 'ios'

const TextInputsScreen = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  })

  return (
    /**
     * Este componente ajusta automáticamente su altura, posición o el relleno (padding) de su contenido basándose en la altura del teclado cuando este aparece.
     */
    <KeyboardAvoidingView
      behavior={isIos ? 'padding' : undefined}
    >
      <ScrollView>
        <ThemedView margin>

          <ThemedCard className='space-y-5'>
            <ThemedTextInput
              placeholder=' Nombre completo'
              onChangeText={(text) => setForm({ ...form, name: text })}
              autoCapitalize={'words'}
              autoComplete='name'
              autoCorrect={false}
              className=' my-2'
            />

            <ThemedTextInput
              placeholder='Email'
              onChangeText={(text) => setForm({ ...form, email: text })}
              autoComplete='email'
              inputMode='email'
              keyboardType='email-address'
              className=' my-2'
            />

            <ThemedTextInput
              placeholder='Teléfono'
              onChangeText={(text) => setForm({ ...form, phone: text })}
              inputMode='tel'
              keyboardType='phone-pad'
              className=' my-2'
            />

            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
            <ThemedText className=' mt-2'>
              {JSON.stringify(form, null, 2)}
            </ThemedText>
          </ThemedCard>

        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default TextInputsScreen;
