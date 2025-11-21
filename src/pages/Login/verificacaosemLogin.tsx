import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function VerificacaoSemLogin({ visible, onClose }: Props) {
  const navigation = useNavigation<any>();

  const [etapa, setEtapa] = useState<'telefone' | 'codigo' | 'success'>('telefone');
  const [telefone, setTelefone] = useState('');
  const [codigo, setCodigo] = useState('');
  const [codigoErrado, setCodigoErrado] = useState(false);

  // TIMER
  const [timer, setTimer] = useState(30);
  const timerRef = useRef<number | null>(null);

  // animação quadrado ativo (pulse)
  const pulse = useRef(new Animated.Value(1)).current;
  const pulseAnimRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (etapa === 'codigo') {
      iniciarTimer();
      startPulse();
    } else {
      pararTimer();
      stopPulse();
    }

    return () => {
      pararTimer();
      stopPulse();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa]);

  function startPulse() {
    stopPulse();
    pulseAnimRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.12, duration: 200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 200, useNativeDriver: true }),
      ])
    );
    pulseAnimRef.current.start();
  }

  function stopPulse() {
    try {
      pulseAnimRef.current && pulseAnimRef.current.stop();
    } catch {
      // ignore
    }
    pulse.setValue(1);
    pulseAnimRef.current = null;
  }

  /* ============================ */
  /*  TIMER                      */
  /* ============================ */

  function iniciarTimer() {
    pararTimer();
    setTimer(30);
    // setInterval in RN returns number
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          pararTimer();
          return 0;
        }
        return t - 1;
      });
    }, 1000) as unknown as number;
  }

  function pararTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current as unknown as number);
      timerRef.current = null;
    }
  }

  function reenviarCodigo() {
    setCodigo('');
    setCodigoErrado(false);
    iniciarTimer();
    // aqui você poderia também chamar sua API para reenviar o SMS
  }

  /* ============================ */
  /*  MÁSCARA DE TELEFONE         */
  /* ============================ */

  function formatarTelefone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    let formatted = digits;

    if (digits.length >= 2) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length >= 7) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }

    return formatted;
  }

  function enviarTelefone() {
    const digits = telefone.replace(/\D/g, '');
    if (digits.length < 11) return;
    setEtapa('codigo');
  }

  /* ==================================== */
  /*  CONFIRMAR CÓDIGO (4 dígitos)        */
  /* ==================================== */

  function confirmarCodigo() {
    if (codigo.length < 4) return;

    // aqui você valida com seu backend; por enquanto simulação com '1234'
    const CORRECT = '1234';

    if (codigo !== CORRECT) {
      setCodigoErrado(true);
      // animação de feedback já visível via borderColor e mensagem
      setTimeout(() => {
        setCodigoErrado(false);
        setCodigo('');
      }, 1500);
      return;
    }

    // sucesso: mostra tela de sucesso
    pararTimer();
    setTimeout(() => {
      setEtapa('success');
    }, 250);
  }

  function handleContinueShopping() {
    // navega para Home e fecha modal
    try {
      navigation.navigate('Inicio');
    } catch {
      // ignore if navigation not available
    }
    onClose();
    // reset internal state
    setTimeout(() => {
      setEtapa('telefone');
      setTelefone('');
      setCodigo('');
      setCodigoErrado(false);
      setTimer(30);
    }, 300);
  }

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>
              {etapa === 'telefone' ? 'Verification' : etapa === 'codigo' ? 'Enter Code' : ''}
            </Text>

            <TouchableOpacity
              onPress={() => {
                onClose();
                // reset
                setTimeout(() => {
                  setEtapa('telefone');
                  setTelefone('');
                  setCodigo('');
                  setCodigoErrado(false);
                  setTimer(30);
                }, 200);
              }}
            >
              <Ionicons name="close" size={22} color="#333" />
            </TouchableOpacity>
          </View>

          {/* SUBTÍTULO */}
          {etapa !== 'success' && (
            <Text style={styles.subtitle}>
              {etapa === 'telefone'
                ? 'Validate your phone, it is done only once in order to register.'
                : 'Enter the 4-digit code sent to your phone.'}
            </Text>
          )}

          {/* ======================= */}
          {/*     TELEFONE            */}
          {/* ======================= */}

          {etapa === 'telefone' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Enter your phone"
                placeholderTextColor="#aaa"
                keyboardType="phone-pad"
                value={telefone}
                onChangeText={(t) => setTelefone(formatarTelefone(t))}
                maxLength={15}
              />

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.sendBtn, telefone.replace(/\D/g, '').length < 11 && { opacity: 0.5 }]}
                  onPress={enviarTelefone}
                  disabled={telefone.replace(/\D/g, '').length < 11}
                >
                  <Text style={styles.sendText}>Send code</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* ======================= */}
          {/* CÓDIGO                  */}
          {/* ======================= */}

          {etapa === 'codigo' && (
            <>
              <View style={styles.codeContainer}>
                {Array(4)
                  .fill(0)
                  .map((_, index) => {
                    const isActive = codigo.length === index;
                    const borderErr = codigoErrado ? { borderColor: '#ff3b30' } : {};
                    const animatedStyle = isActive ? { transform: [{ scale: pulse }] } : undefined;

                    return (
                      <Animated.View
                        key={index}
                        style={[
                          styles.codeBox,
                          borderErr,
                          animatedStyle,
                        ]}
                      >
                        <Text style={styles.codeText}>
                          {codigo[index] ?? ''}
                        </Text>
                      </Animated.View>
                    );
                  })}

                {/* INPUT INVISÍVEL */}
                <TextInput
                  value={codigo}
                  onChangeText={(t) => {
                    // only digits
                    const clean = t.replace(/\D/g, '').slice(0, 4);
                    setCodigo(clean);
                    if (clean.length === 4) {
                      setTimeout(confirmarCodigo, 200);
                    } else {
                      setCodigoErrado(false);
                    }
                  }}
                  keyboardType="numeric"
                  maxLength={4}
                  autoFocus
                  style={styles.hiddenInput}
                />
              </View>

              {/* TEXTO DE ERRO */}
              {codigoErrado && (
                <Text style={styles.errorText}>The code is incorrect</Text>
              )}

              {/* TIMER / RESEND */}
              {timer > 0 ? (
                <Text style={styles.timerText}>
                  Resend code in <Text style={{ fontWeight: '700' }}>{timer}s</Text>
                </Text>
              ) : (
                <TouchableOpacity onPress={reenviarCodigo}>
                  <Text style={styles.resendText}>Resend code</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.sendBtn, codigo.length < 4 && { opacity: 0.6 }]}
                onPress={confirmarCodigo}
                disabled={codigo.length < 4}
              >
                <Text style={styles.sendText}>Confirm</Text>
              </TouchableOpacity>
            </>
          )}

          {/* ======================= */}
          {/* SUCCESS SCREEN INSIDE MODAL */}
          {/* ======================= */}

          {etapa === 'success' && (
            <View style={styles.successWrapper}>
              <View style={styles.successContent}>
                {/* IMAGE — using the local path you provided */}
             <Image
  source={require('../assets/celularRegistrado.png')}
  style={styles.successImage}
  resizeMode="contain"
/>

                <Text style={styles.successTitle}>Register Confirmed!</Text>

                <Text style={styles.successSubtitle}>
                  Your order has been confirmed, we will send you confirmation email shortly.
                </Text>

                <TouchableOpacity style={styles.greyButton} onPress={() => { /* optional: go to Orders */ }}>
                  <Text style={styles.greyButtonText}>Go to Orders</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.redButton} onPress={handleContinueShopping}>
                <Text style={styles.redButtonText}>Continue Shopping</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

/* ===========================================================
   ESTILOS
=========================================================== */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: '88%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18,
    elevation: 5,
    maxHeight: '90%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 21, fontWeight: '700', color: '#111' },
  subtitle: {
    marginTop: 12,
    marginBottom: 15,
    fontSize: 14,
    color: '#666',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    backgroundColor: '#f1f1f1',
    borderRadius: 50,
  },
  cancelText: { fontSize: 15, color: '#333' },
  sendBtn: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    backgroundColor: '#e63946',
    borderRadius: 50,
    marginTop: 10,
  },
  sendText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },

  /* CODE BOXES */
  codeContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 25,
    position: 'relative',
  },
  codeBox: {
    width: 55,
    height: 55,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  codeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  hiddenInput: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0,
  },
  errorText: {
    color: '#ff3b30',
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 8,
  },

  timerText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },

  resendText: {
    color: '#6a0dad',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },

  /* SUCCESS */
  successWrapper: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  successContent: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  successImage: {
    width: 180,
    height: 180,
    marginTop: 10,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 14,
    color: '#111',
    textAlign: 'center',
  },
  successSubtitle: {
    textAlign: 'center',
    color: '#777',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  greyButton: {
    marginTop: 24,
    width: '78%',
    paddingVertical: 12,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    alignItems: 'center',
  },
  greyButtonText: {
    color: '#b3b3b3',
    fontWeight: '600',
    fontSize: 16,
    paddingHorizontal:10,
  },
  redButton: {
    backgroundColor: '#e60000',
    width: '100%',
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
    borderRadius: 10,
  },
  redButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
