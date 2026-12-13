// Source comment. Editing it updates the explanation only.
// Keep login and registration in one form. Changing the mode toggles the name field, validation, and authentication action.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from @expo/vector-icons. Changing the module or bindings must match the library’s exports and SDK version.
import { Ionicons } from '@expo/vector-icons';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Field, Page, colors, styles, useAction } from '@/features/ui';

// Defines Login. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Login() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { authenticate } = useSession();
  // Creates the register state and its setRegister updater. Changing the initializer changes the first render and can affect form defaults.
  const [register, setRegister] = useState(false);
  // Creates the name state and its setName updater. Changing the initializer changes the first render and can affect form defaults.
  const [name, setName] = useState('');
  // Creates the email state and its setEmail updater. Changing the initializer changes the first render and can affect form defaults.
  const [email, setEmail] = useState('');
  // Creates the password state and its setPassword updater. Changing the initializer changes the first render and can affect form defaults.
  const [password, setPassword] = useState('');
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <SafeAreaView style={styles.page}>
      {/* Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Page title="Selamat datang">
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <View style={styles.brandPanel}>
          {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Ionicons name="bag-handle-outline" size={34} color={colors.greenDark} />
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.brandTitle}>JasTipGo</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.text}>Titip barang dari berbagai destinasi, dalam satu aplikasi.</Text>
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <View style={styles.card}>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.heading}>{register ? 'Buat akun baru' : 'Masuk ke akun'}</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.muted}>{register ? 'Daftar untuk mulai menggunakan JasTipGo.' : 'Masuk untuk melihat trip dan barang titipan.'}</Text>
          {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          {register && <Field label="Nama lengkap" value={name} onChangeText={setName} maxLength={100} placeholder="Nama kamu" />}
          {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. autoCapitalize sets automatic capitalization mode. autoCorrect sets whether to offer text corrections. keyboardType sets keyboard layout offered for input. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="nama@email.com" />
          {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. autoCapitalize sets automatic capitalization mode. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Field label="Kata sandi" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" placeholder="Masukkan kata sandi" />
          {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Feedback error={action.error} loading={action.busy} />
          {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title={register ? 'Daftar sekarang' : 'Masuk'} disabled={action.busy} onPress={() => void action.run(async () => {
            // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
            if (!email.trim() || !password || (register && !name.trim())) throw new Error('Lengkapi semua kolom.');
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (register && password.length < 8) throw new Error('Kata sandi minimal 8 karakter.');
            // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
            await authenticate(register, { email: email.trim(), password, ...(register ? { name: name.trim() } : {}) });
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          })} />
          {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title={register ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'} secondary disabled={action.busy} onPress={() => setRegister(!register)} />
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={[styles.muted, { textAlign: 'center' }]}>Jastip jadi lebih mudah bersama JasTipGo.</Text>
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </Page>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </SafeAreaView>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
