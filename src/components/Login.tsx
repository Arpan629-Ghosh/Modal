import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';

interface LoginProps {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  registerOpen: boolean;
    setRegisterOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface LoginFormData{
  email: string;
  password: string;
}

const Login: React.FC<LoginProps> = ({openModal, setOpenModal, registerOpen, setRegisterOpen}) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: ""
  })
    const passwordRef = useRef<TextInput | null>(null);
    
    const handlePress = () => {
        setOpenModal(false)
        setRegisterOpen(!registerOpen)
    }
  
  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name] : value
    }))
  }

  return (
    <View style={[
      styles.container,
   
    ]}>
      <Text style={styles.headerText}>Email Id: </Text>
      <TextInput
        placeholder="Enter Email..."
        placeholderTextColor="gray"
        textContentType="emailAddress"
        cursorColor="red"
        keyboardType="email-address"
        value={formData.email}
        onChangeText={(text) => handleInputChange("email", text)}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        style={styles.textInput}
        allowFontScaling={false}
        maxFontSizeMultiplier={1.5}
        disableFullscreenUI={true}
        enablesReturnKeyAutomatically={true}
        selectTextOnFocus={true}
      />
      <Text style={styles.headerText}>Password: </Text>
      <TextInput
        ref={passwordRef}
        placeholder="Enter Password..."
        placeholderTextColor="gray"
        value={formData.password}
        onChangeText={(text) => handleInputChange("password", text)}
        returnKeyType="done"
        maxLength={8}
        secureTextEntry
        style={styles.textInput}
        keyboardAppearance="dark"
        textContentType="password"
      />

      <View style={styles.nestedContainer}>
        <Pressable
          android_ripple={{
            color: 'red',
            borderless: false,
            radius: 100,
            foreground: true,
          }}
          onHoverIn={() => console.log('Mouse Hovered')}
          onHoverOut={() => console.log('Mouse Lifted')}
          onPressIn={() => console.log('onPressIn')}
          onPress={() => setOpenModal(!openModal)}
          style={({ pressed }) => [
            styles.btn,
            { opacity: pressed ? 0.5 : 1 },
            { scale: pressed ? 0.95 : 1 },
          ]}
          delayLongPress={1000}
          onLongPress={() => console.log('onLongPressIn')}
          disabled={false}
          hitSlop={20}
                  pressRetentionOffset={50}
                  
        >
          <Text style={styles.btnTxt}>Login</Text>
        </Pressable>

        <TouchableHighlight
          activeOpacity={0.5}
          disabled={false}
          hitSlop={20}
          delayLongPress={1000}
          onLongPress={() => console.log('onLongPressIn')}
          onPressIn={() => {
            console.log('forget clicked');
          }}
          onPressOut={() => {
            console.log('finger lift from forget button');
          }}
          onPress={() => {
            setOpenModal(!openModal)
          }}
          pressRetentionOffset={50}
          underlayColor="gray"
        >
          <Text style={styles.forget}>Forget / Reset Password?</Text>
        </TouchableHighlight>
      </View>
      <View style={styles.regView}>
        <Text style={styles.regTxt}>Don't have an account?</Text>
        <TouchableOpacity
          activeOpacity={0.5}
          disabled={false}
          hitSlop={20}
          delayLongPress={1000}
          onLongPress={() => console.log('onLongPressIn')}
          onPressIn={() => {
            console.log('register clicked');
          }}
          onPressOut={() => {
            console.log('finger lift from register button');
          }}
          onPress={handlePress}
          // eslint-disable-next-line react-native/no-inline-styles
          style={[styles.btn, { backgroundColor: 'green' }]}
          pressRetentionOffset={50}
        >
          <Text style={styles.regbtntxt}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
    container: {
  
    marginTop: 20,
    marginBottom: 20,
    padding: 20,
  },
  nestedContainer: {
    marginTop: 15,
    alignItems: 'baseline',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
    textInput: {
      
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
    marginTop: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  btn: {
    height: 40,
    width: 80,
    backgroundColor: 'blue',
    padding: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  btnTxt: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  regTxt: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  regbtntxt: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  regView: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  forget: {
    color: 'blue',
    fontSize: 14,
  },
});
