import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';

interface LoginProps {

  registerOpen: boolean;
      setRegisterOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface RegisterFormData {
  name: string;
  email: string;
  password: string
}

const Register: React.FC<LoginProps> = ({

    registerOpen,
  setRegisterOpen
}) => {
    
  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: ""
    })
    const passwordRef = useRef<TextInput | null>(null);
  const emailRef = useRef<TextInput | null>(null);
  
  const handleInputChange = (name : string, value : string ) => {
    setFormData((prev) => ({
      ...prev,
      [name] : value
    }))
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Full Name: </Text>
      <TextInput
        placeholder="Enter Full Name..."
        placeholderTextColor="gray"
        textContentType="name"
        keyboardType="name-phone-pad"
        value={formData.name}
        onChangeText={(text) => handleInputChange("name", text)}
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
        style={styles.textInput}
        allowFontScaling={false}
        maxFontSizeMultiplier={1.5}
        disableFullscreenUI={true}
        enablesReturnKeyAutomatically={true}
        selectTextOnFocus={true}
          />
          
      <Text style={styles.headerText}>Email Id: </Text>
          <TextInput
              ref={emailRef}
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

      
      <View style={styles.regView}>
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
          onPress={() => {
            setRegisterOpen(!registerOpen)
          }}
          // eslint-disable-next-line react-native/no-inline-styles
          style={[styles.btn, { backgroundColor: 'green' }]}
          pressRetentionOffset={50}
        >
          <Text style={styles.regbtntxt} >Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Register;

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
