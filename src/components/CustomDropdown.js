import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { FontAwesome } from '@expo/vector-icons';

const CustomDropdown = ({
  search,
  heading,
  data,
  labelField,
  valueField,
  selectedValue,
  placeholder,
  setSelectedValue,
  searchPlaceholder,
  maxHeight = 300,
  Isdisable,
}) => {
  return (
    <View style={styles.container}>
      {heading ? <Text style={styles.label}>{heading}</Text> : null}

      <Dropdown
        style={Isdisable ? styles.dropdownDisabled : styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search={search}
        maxHeight={maxHeight}
        labelField={labelField}
        valueField={valueField}
        placeholder={placeholder}
        searchPlaceholder={searchPlaceholder}
        disable={Isdisable}
        value={selectedValue}
        onChange={(item) => {
          setSelectedValue(item);
        }}
        renderRightIcon={() => (
          <View style={styles.iconWrapper}>
            <FontAwesome
              name="sort-down"
              size={16}
              color="#B3B3B3"
            />
          </View>
        )}
      />
    </View>
  );
};

export default CustomDropdown;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 8,
  },
  label: {
    color: '#424242',
    fontWeight: '700',
    paddingVertical: 4,
    fontSize: 14,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingLeft: 10,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
  },
  dropdownDisabled: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingLeft: 10,
    backgroundColor: '#F7F7F7',
    paddingVertical: 10,
  },
  placeholderStyle: {
    fontSize: 16,
    color: 'gray',
  },
  selectedTextStyle: {
    fontSize: 16,
    fontWeight: '400',
    color: 'black',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color: 'black',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  iconWrapper: {
    position: 'absolute',
    right: 12,
    top: 6,
  },
});