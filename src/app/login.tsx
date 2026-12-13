// Keep login and registration in one form. Changing the mode toggles the name field, validation, and authentication action.

import { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSession } from '@/features/session';
import { Button, Feedback, Field, Page, colors, styles, useAction } from '@/features/ui';

export default function Login() {
  const { authenticate } = useSession();
  const [register, setRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const action = useAction();

  return (
    <SafeAreaView style={styles.page}>
      <Page title="Selamat datang">
        <View style={styles.brandPanel}>
          <Ionicons name="bag-handle-outline" size={34} color={colors.greenDark} />
          <Text style={styles.brandTitle}>JasTipGo</Text>
          <Text style={styles.text}>Titip barang dari berbagai destinasi, dalam satu aplikasi.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.heading}>{register ? 'Buat akun baru' : 'Masuk ke akun'}</Text>
          <Text style={styles.muted}>{register ? 'Daftar untuk mulai menggunakan JasTipGo.' : 'Masuk untuk melihat trip dan barang titipan.'}</Text>
          {register && <Field label="Nama lengkap" value={name} onChangeText={setName} maxLength={100} placeholder="Nama kamu" />}
          <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="nama@email.com" />
          <Field label="Kata sandi" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" placeholder="Masukkan kata sandi" />
          <Feedback error={action.error} loading={action.busy} />
          <Button title={register ? 'Daftar sekarang' : 'Masuk'} disabled={action.busy} onPress={() => void action.run(async () => {
            if (!email.trim() || !password || (register && !name.trim())) throw new Error('Lengkapi semua kolom.');
            if (register && password.length < 8) throw new Error('Kata sandi minimal 8 karakter.');
            await authenticate(register, { email: email.trim(), password, ...(register ? { name: name.trim() } : {}) });
          })} />
          <Button title={register ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'} secondary disabled={action.busy} onPress={() => setRegister(!register)} />
        </View>
        <Text style={[styles.muted, { textAlign: 'center' }]}>Jastip jadi lebih mudah bersama JasTipGo.</Text>
      </Page>
    </SafeAreaView>
  );
}
