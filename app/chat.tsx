import { View, Text, Image, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);

SplashScreen.preventAutoHideAsync();

const messages = [
  {
    sender: 'Sarah',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0sQJFExv-qenFTtS1BxLQPN6S-O6x06D2Y6TKcaGI02UJIOj0O_TH9WSb2X9GjOzX8OjCqzXRgujFH6tprRsbTi9_5Lg1Fq2GUomK6n_a9qBQKHVjFqF6FjI0K6Nf4aAG-t3PsL6fpdScUMQdb34ZgomTPHJvuioFLfnTg09gKXSJUJ-_8m7Tf8oH_xHIsIR-x7CjkRHhWsM5WChV59GUeJWamU8uPg9TAT7wwbKj281uu-tH6aPVx0G-btOHt-sXzahvPIlks54',
    time: '10:30 AM',
    text: "Hey, I'm here for you. What's on your mind?",
    type: 'received',
  },
  {
    sender: 'You',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP3_KUCv_VTI87Yf5KUZfZTkIWFPg8FCXT5n_89YnShJVx_emXBLxDTrQfgp22iGGAWYMTw-W8112oXlFUJyW3joSq-nMSHvLZqkpH2mTV_Qk7RmQKnf0iRSp9_CXq_oJ7SiBbCLYshTLddIZgXyOgKhjXARFMBvbmebLO5A408vUxiu6wInZrI1FU5bKLuLkAYj0MxZ4M4jZKeldSYORBQbDVYB4s_Puyo_XZ4oENtJR1kouvnA9ups8TaEUti73OPtmR55VyshQ',
    time: '10:31 AM',
    text: "Thanks for being here. I've just had a really rough day.",
    type: 'sent',
  },
];

export default function ChatScreen() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [fontsLoaded] = useFonts({
    'Inter-Regular': require('../../assets/fonts/Inter-Regular.woff2'),
    'Inter-Medium': require('../../assets/fonts/Inter-Medium.woff2'),
    'Inter-Bold': require('../../assets/fonts/Inter-Bold.woff2'),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark" onLayout={onLayoutRootView}>
      <StyledView className="flex-1">
        <StyledView className="sticky top-0 z-10 flex-row shrink-0 items-center justify-between border-b border-slate-200/80 bg-background-light/80 px-4 py-3 backdrop-blur-sm dark:border-slate-800/80 dark:bg-background-dark/80">
          <StyledView className="flex-row items-center gap-3">
            <StyledImage
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9"
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeeei651_buA3qnzFtgNs5jg1CrlgDdq4dmsOjx3q73DJRSV4_p9Mqbt6PH1h-NpVR3FeTRunAao-y_SAeh54YG63h3U2jHfmRHxcaQi4F_6cesCAnQUSL_U7DPiV3cth-9jwCxXe1npERZ7NOu0gQHE_35TnAuRvHCBJw56NfE_oU2x62dpNLGDmWdgtm_MbZKm_0q2rLg5kYQKuRlDcmrLgC7GciynyxypB_lyTvb_Hvp_0avYV-gtDfuu83IV09VfJsv7DmSS4' }}
            />
            <StyledText className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight" style={{ fontFamily: 'Inter-Bold' }}>Chat with Sarah</StyledText>
          </StyledView>
          <StyledView className="flex-row items-center gap-4">
            <StyledText className="text-slate-600 dark:text-slate-400 text-sm font-medium" style={{ fontFamily: 'Inter-Medium' }}>59:45</StyledText>
            <StyledTouchableOpacity className="flex cursor-pointer items-center justify-center rounded-full h-9 w-9 bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800">
              <MaterialIcons name="close" size={24} />
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>
        <StyledScrollView className="flex-1">
          {bannerVisible && (
            <StyledView className="p-4">
              <StyledView className="flex flex-1 flex-col items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <StyledView className="flex flex-col gap-1">
                  <StyledText className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight" style={{ fontFamily: 'Inter-Bold' }}>This is a safe space.</StyledText>
                  <StyledText className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal" style={{ fontFamily: 'Inter-Regular' }}>All messages will be deleted in 24 hours.</StyledText>
                </StyledView>
                <StyledTouchableOpacity onPress={() => setBannerVisible(false)} className="text-sm font-bold leading-normal tracking-[0.015em] flex-row gap-2 text-slate-700 dark:text-slate-300 items-center">
                  <StyledText style={{ fontFamily: 'Inter-Bold' }}>Dismiss</StyledText>
                </StyledTouchableOpacity>
              </StyledView>
            </StyledView>
          )}
          <StyledView className="flex-row items-center justify-center p-4">
            <StyledText className="text-slate-500 dark:text-slate-500 text-xs font-medium uppercase tracking-wider" style={{ fontFamily: 'Inter-Medium' }}>Session Started</StyledText>
          </StyledView>
          <StyledView className="flex-grow space-y-2 px-4">
            {messages.map((message, index) => (
              <StyledView key={index} className={`flex-row items-end gap-3 ${message.type === 'sent' ? 'justify-end' : ''}`}>
                {message.type === 'received' && <StyledImage className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-8 shrink-0" source={{ uri: message.avatar }} />}
                <StyledView className={`flex flex-1 flex-col gap-1 ${message.type === 'sent' ? 'items-end' : 'items-start'}`}>
                  <StyledView className="flex-row items-baseline gap-2">
                    <StyledText className="text-slate-800 dark:text-slate-200 text-sm font-semibold" style={{ fontFamily: 'Inter-Medium' }}>{message.sender}</StyledText>
                    <StyledText className="text-slate-500 dark:text-slate-500 text-[11px]" style={{ fontFamily: 'Inter-Regular' }}>{message.time}</StyledText>
                  </StyledView>
                  <StyledText className={`text-base font-normal leading-normal flex max-w-[80%] rounded-lg px-4 py-3 ${message.type === 'sent' ? 'rounded-br-none bg-primary text-slate-50' : 'rounded-bl-none bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-50'}`} style={{ fontFamily: 'Inter-Regular' }}>
                    {message.text}
                  </StyledText>
                </StyledView>
                {message.type === 'sent' && <StyledImage className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-8 shrink-0" source={{ uri: message.avatar }} />}
              </StyledView>
            ))}
          </StyledView>
        </StyledScrollView>
        <StyledView className="sticky bottom-0 mt-auto flex-row shrink-0 items-center gap-2 border-t border-slate-200/80 bg-background-light/80 p-3 backdrop-blur-sm dark:border-slate-800/80 dark:bg-background-dark/80">
          <StyledTextInput
            className="flex-1 rounded-full border-slate-300 bg-slate-100 px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-primary dark:focus:ring-primary"
            placeholder="Type your message here..."
            style={{ fontFamily: 'Inter-Regular' }}
          />
          <StyledTouchableOpacity className="flex size-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary text-white transition-colors hover:bg-primary/90">
            <MaterialIcons name="send" size={24} color="white" />
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}
