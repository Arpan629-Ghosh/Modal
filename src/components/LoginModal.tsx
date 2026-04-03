import { Alert, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, TouchableWithoutFeedback, View } from 'react-native'
import Login from './Login';

interface LoginProps {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  registerOpen: boolean;
    setRegisterOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const LoginModal: React.FC<LoginProps>= ({openModal, setOpenModal, registerOpen, setRegisterOpen}) => {
    

    
  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        visible={openModal}
        transparent={true}
        onRequestClose={() => {
          Alert.alert('Modal has been closed');
          setOpenModal(!openModal);
        }}
        supportedOrientations={['portrait', 'landscape']}
        allowSwipeDismissal={true}
      >
        <Pressable style={styles.overlay} onPress={() => setOpenModal(false)}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardContainer}
            enabled={true}
            keyboardVerticalOffset={3}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <View style={styles.modalView}>
                <Login
                  openModal={openModal}
                  setOpenModal={setOpenModal}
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
}

export default LoginModal

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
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
  keyboardContainer: {
      flex: 1,
      justifyContent: "flex-end"
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 20,
  },
  button: {
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
});