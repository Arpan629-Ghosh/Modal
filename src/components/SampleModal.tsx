import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const SampleModal = () => {
    const [showModal, setShowModal] = useState(false);
    const [orientation, setOrientation] = useState('potrait')
    return (
      <View style={styles.centeredView}>
        <Modal
          animationType="slide"
                transparent={false} 
                backdropColor="blue"
                visible={showModal}
                hardwareAccelerated={true}
                presentationStyle='formSheet'
                // navigationBarTranslucent={true}
          onRequestClose={() => {
            Alert.alert('Modal has been closed.');
            setShowModal(!showModal);
          }}
                onDismiss={() => {
                    console.log("Modal dissmiss")
                }}
                onOrientationChange={(event) => setOrientation(event.nativeEvent.orientation)}
                allowSwipeDismissal={true}
                onShow={() => {
                    console.log("Modal open")
                }}
            >
                <View>
                    <Text>Orientation: {orientation }</Text>
                </View>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>This is sample modal</Text>
              <Pressable
                onPress={() => setShowModal(!showModal)}
                style={[styles.button, styles.buttonClose]}
              >
                <Text style={styles.textStyle}>Hide Modal</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
        <Pressable
          onPress={() => setShowModal(true)}
          style={[styles.button, styles.buttonOpen]}
        >
          <Text style={styles.textStyle}>Show Modal</Text>
        </Pressable>
      </View>
    );
}

export default SampleModal

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 20,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});