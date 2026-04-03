import { Alert, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, TouchableWithoutFeedback, View } from 'react-native'
import React from 'react'
import Register from './Register';

interface RegisterProps {

  registerOpen: boolean;
      setRegisterOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const RegisterModal: React.FC<RegisterProps>  = ({ registerOpen, setRegisterOpen }) => {
  return (
    <View>
      <Modal
        animationType="slide"
        visible={registerOpen}
        transparent={false}
        onRequestClose={() => {
          Alert.alert('Modal has been closed');
          setRegisterOpen(!registerOpen);
        }}
        supportedOrientations={['portrait', 'landscape']}
        allowSwipeDismissal={true}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setRegisterOpen(false)}
        >
        
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.keyboardContainer}
              enabled={true}
            >
              <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.modalView}>
                  <Register
                    registerOpen={registerOpen}
                    setRegisterOpen={setRegisterOpen}
                  />
                </View>
              </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
  
        </Pressable>
      </Modal>
    </View>
  );
};

export default RegisterModal

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  keyboardContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalView: {
    width: '100%',
    height: '60%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },
});