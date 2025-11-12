import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);

export default function AddPeersScreen() {
  const [peers, setPeers] = useState(['', '', '']);

  const handlePeerChange = (text, index) => {
    const newPeers = [...peers];
    newPeers[index] = text;
    setPeers(newPeers);
  };

  const addPeer = () => {
    setPeers([...peers, '']);
  };

  const clearPeer = (index) => {
    const newPeers = [...peers];
    newPeers[index] = '';
    setPeers(newPeers);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StyledView className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between flex-row sticky top-0 z-10 border-b border-border-light dark:border-border-dark">
        <StyledTouchableOpacity className="flex size-12 shrink-0 items-center justify-start">
          <MaterialIcons name="arrow-back" size={24} />
        </StyledTouchableOpacity>
        <StyledText className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Your Support Circle</StyledText>
        <StyledView className="size-12 shrink-0" />
      </StyledView>
      <StyledScrollView className="flex-1 p-4">
        <StyledView className="pt-5 pb-3">
          <StyledText className="text-text-light dark:text-text-dark tracking-tight text-[28px] font-bold leading-tight text-left">Add trusted peers</StyledText>
        </StyledView>
        <StyledView className="pb-3 pt-1">
          <StyledText className="text-subtle-light dark:text-subtle-dark text-base font-normal leading-normal">Add the people you trust most. They will be notified when you need support.</StyledText>
        </StyledView>
        <StyledView className="flex-row items-start gap-2 p-3 my-4 rounded-lg bg-primary/30 dark:bg-primary/20">
          <MaterialIcons name="privacy-tip" size={20} className="text-subtle-light dark:text-subtle-dark mt-0.5" />
          <StyledText className="text-sm text-subtle-light dark:text-subtle-dark flex-1">Your privacy is important. Emails are only used for support notifications and are never shared.</StyledText>
        </StyledView>
        <StyledView className="flex-col gap-4">
          {peers.map((peer, index) => (
            <StyledView key={index} className="flex-col min-w-40 flex-1">
              <StyledText className="text-text-light dark:text-text-dark text-base font-medium leading-normal pb-2">Peer {index + 1} Email</StyledText>
              <StyledView className="flex-row w-full flex-1 items-stretch rounded-lg border border-border-light dark:border-border-dark focus-within:ring-2 focus-within:ring-accent dark:focus-within:ring-accent-dark">
                <StyledTextInput
                  className="flex-1 w-full min-w-0 resize-none overflow-hidden text-text-light dark:text-text-dark focus:outline-0 focus:ring-0 border-0 bg-background-light dark:bg-background-dark h-14 placeholder:text-subtle-light dark:placeholder:text-subtle-dark p-[15px] pr-2 text-base font-normal leading-normal"
                  placeholder="name@example.com"
                  value={peer}
                  onChangeText={(text) => handlePeerChange(text, index)}
                />
                {index > 0 && (
                  <StyledTouchableOpacity onPress={() => clearPeer(index)} className="text-subtle-light dark:text-subtle-dark flex bg-background-light dark:bg-background-dark items-center justify-center pr-[15px]">
                    <MaterialIcons name="close" size={24} />
                  </StyledTouchableOpacity>
                )}
              </StyledView>
            </StyledView>
          ))}
        </StyledView>
        <StyledTouchableOpacity onPress={addPeer} className="mt-6 flex-row items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border-light dark:border-border-dark p-4 text-center text-accent dark:text-accent-dark hover:bg-primary/20 dark:hover:bg-primary/10 transition-colors">
          <MaterialIcons name="add" size={24} />
          <StyledText className="font-medium">Add Another Peer</StyledText>
        </StyledTouchableOpacity>
      </StyledScrollView>
      <StyledView className="w-full p-4 bg-background-light dark:bg-background-dark sticky bottom-0 border-t border-border-light dark:border-border-dark">
        <StyledTouchableOpacity className="flex w-full items-center justify-center rounded-xl bg-accent dark:bg-accent-dark h-14 text-center font-bold text-white transition-colors hover:bg-opacity-90 disabled:opacity-50">
          <StyledText className="text-white">Save Support Circle</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
}
