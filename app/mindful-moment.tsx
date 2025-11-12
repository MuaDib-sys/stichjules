import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

export default function MindfulMomentScreen() {
  const [timeLeft, setTimeLeft] = useState(45);

  useEffect(() => {
    if (timeLeft === 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StyledView className="flex-1 flex-col items-center justify-center p-6 text-center">
        <StyledView className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent/20">
          <MaterialIcons name="hourglass-empty" size={50} className="text-accent dark:text-accent-dark" />
        </StyledView>
        <StyledText className="text-3xl font-bold leading-tight tracking-tight text-[#111418] dark:text-white px-4 pb-3 pt-6">
          Taking a moment
        </StyledText>
        <StyledText className="text-base font-normal leading-normal max-w-sm pb-3 pt-1 px-4 text-center text-text-light dark:text-text-dark">
          This short break is a gentle pause for reflection. Take a deep breath before your next session.
        </StyledText>
        <StyledView className="flex-row gap-4 py-8 px-4 w-full max-w-xs">
          <StyledView className="flex-grow basis-0 flex-col items-stretch gap-2">
            <StyledView className="flex h-16 w-full grow items-center justify-center rounded-xl px-3 bg-primary dark:bg-gray-700">
              <StyledText className="text-3xl font-bold leading-tight tracking-[-0.015em] text-[#111418] dark:text-white">{String(minutes).padStart(2, '0')}</StyledText>
            </StyledView>
            <StyledView className="flex items-center justify-center"><StyledText className="text-sm font-normal leading-normal text-text-light dark:text-text-dark">Minutes</StyledText></StyledView>
          </StyledView>
          <StyledView className="flex items-center justify-center text-3xl font-bold pb-8 text-[#111418] dark:text-white">:</StyledView>
          <StyledView className="flex-grow basis-0 flex-col items-stretch gap-2">
            <StyledView className="flex h-16 w-full grow items-center justify-center rounded-xl px-3 bg-primary dark:bg-gray-700">
              <StyledText className="text-3xl font-bold leading-tight tracking-[-0.015em] text-[#111418] dark:text-white">{String(seconds).padStart(2, '0')}</StyledText>
            </StyledView>
            <StyledView className="flex items-center justify-center"><StyledText className="text-sm font-normal leading-normal text-text-light dark:text-text-dark">Seconds</StyledText></StyledView>
          </StyledView>
        </StyledView>
        <StyledView className="flex-grow" />
        <StyledView className="w-full max-w-sm space-y-4 px-4 pb-4 pt-8">
          <StyledTouchableOpacity
            disabled={timeLeft > 0}
            onPress={() => router.push('/chat')}
            className={`flex h-12 w-full items-center justify-center rounded-xl px-6 text-base font-medium ${timeLeft > 0 ? 'bg-gray-300 dark:bg-gray-600' : 'bg-accent dark:bg-accent-dark'}`}
          >
            <StyledText className={`${timeLeft > 0 ? 'text-gray-500 dark:text-gray-400' : 'text-white'}`}>Start a New Session</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity>
            <StyledText className="text-base font-medium text-accent dark:text-accent-dark hover:underline">Access Resources</StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
      <StyledView className="sticky bottom-0 w-full border-t border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark">
        <StyledView className="mx-auto flex-row h-20 max-w-md items-center justify-around px-4">
          <StyledTouchableOpacity onPress={() => router.push('/support-circle')} className="flex flex-col items-center gap-1 text-text-light dark:text-text-dark">
            <MaterialIcons name="home" size={24} />
            <StyledText className="text-xs font-medium">Home</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity onPress={() => router.push('/chat')} className="flex flex-col items-center gap-1 text-accent dark:text-accent-dark">
            <MaterialIcons name="forum" size={24} />
            <StyledText className="text-xs font-medium">Chat</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity className="flex flex-col items-center gap-1 text-text-light dark:text-text-dark">
            <MaterialIcons name="self-improvement" size={24} />
            <StyledText className="text-xs font-medium">Resources</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity className="flex flex-col items-center gap-1 text-text-light dark:text-text-dark">
            <MaterialIcons name="person" size={24} />
            <StyledText className="text-xs font-medium">Profile</StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
}
