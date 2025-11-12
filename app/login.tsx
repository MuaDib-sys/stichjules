import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

export default function LoginScreen() {
  return (
    <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StyledView className="flex-1">
        <StyledView className="flex-row items-center px-4 pt-4 pb-2 justify-between">
          <StyledTouchableOpacity onPress={() => router.back()} className="flex size-12 items-center justify-center">
            <MaterialIcons name="arrow-back" size={24} />
          </StyledTouchableOpacity>
        </StyledView>
        <StyledView className="flex-1 justify-between px-4">
          <StyledView>
            <StyledText className="tracking-tight text-[32px] font-bold leading-tight text-left pb-3 pt-6 text-text-light dark:text-text-dark">What's your email?</StyledText>
            <StyledView className="mt-8 flex flex-col overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-background-dark shadow-sm">
              <StyledView className="flex-row items-center gap-4 px-4 py-1">
                <MaterialIcons name="mail" size={24} className="text-subtle-light dark:text-subtle-dark" />
                <StyledView className="flex w-full flex-col">
                  <StyledText className="text-xs font-medium text-subtle-light dark:text-subtle-dark pt-3">Email address</StyledText>
                  <StyledTextInput
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden border-none bg-transparent p-0 py-2 text-base font-normal leading-normal text-text-light dark:text-text-dark placeholder:text-subtle-light dark:placeholder:text-subtle-dark focus:outline-none focus:ring-0"
                    placeholder="you@example.com"
                    keyboardType="email-address"
                  />
                </StyledView>
              </StyledView>
              <StyledView className="border-t border-border-light dark:border-border-dark" />
              <StyledTouchableOpacity onPress={() => router.push('/support-circle')} className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-none bg-primary h-14 px-5 text-text-light text-base font-bold leading-normal tracking-[0.015em]">
                <StyledText className="truncate text-text-light">Continue</StyledText>
              </StyledTouchableOpacity>
            </StyledView>
            <StyledView className="pt-6">
              <StyledText className="text-center text-sm font-medium leading-normal text-subtle-light dark:text-subtle-dark underline">Sign in with password instead</StyledText>
            </StyledView>
          </StyledView>
          <StyledView className="pb-8 pt-4">
            <StyledText className="text-center text-xs text-subtle-light dark:text-subtle-dark">
              By continuing, you agree to our <StyledText className="font-medium underline text-text-light dark:text-text-dark">Terms of Service</StyledText> and <StyledText className="font-medium underline text-text-light dark:text-text-dark">Privacy Policy</StyledText>.
            </StyledText>
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}
