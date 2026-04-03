import React, { useState } from 'react'
import LoginModal from './LoginModal';
import RegisterModal from './RegisterModal';
import { Pressable, StyleSheet, Text, View } from 'react-native';



const ModalSystem = () => {
    const [openModal, setOpenModal] = useState<boolean>(false)
    const [registerOpen, setRegisterOpen] = useState(false);
    const handlePress = () => {
      setOpenModal(true);
    };
   
  return (
    <View style={styles.container}>
      <LoginModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        registerOpen={registerOpen}
        setRegisterOpen={setRegisterOpen}
      />
      {registerOpen && (
        <RegisterModal
          registerOpen={registerOpen}
          setRegisterOpen={setRegisterOpen}
        />
      )}

      <Pressable
        onPress={handlePress}
        style={[styles.button, styles.buttonOpen]}
      >
        <Text style={styles.textStyle}> Click to login </Text>
      </Pressable>
    </View>
  );
}

export default ModalSystem

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
  },
  button: {
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 20,
  },
});