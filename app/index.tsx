import { View, Text, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { router } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

export default function OnboardingScreen() {
  return (
    <StyledSafeAreaView className="flex-1 bg-gradient-to-br from-purple-100 to-indigo-100">
      <StyledView className="flex-1 justify-center items-center px-6 py-10">
        <StyledView className="bg-purple-600 rounded-2xl p-4 inline-block mb-8">
          <StyledImage
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqpJC4ymqYJ9HEdEp3fGJhTXmIDZzMa65xw8ZYAy7DMEG5why8_MtN9cooaeNOYQq80BYIB5jChG6l9IdqtuQ3viW1e8PIIJGZqlTRBErNW7X-HcyNksBn9n9IhAfef3DtrZaI6rcq-WkRuyCEx9VPB5Z801GFaKTDOkORvjKxmXPaNXoNybChanIs7YUvbugmalXyHZkzph-Dxjd3PxvpIlFnFfNeoL_Q1AzbM6_Y6LyiZM33ct6-qgNaGsjIjYgcf9umzmYPibs' }}
            className="w-12 h-12"
          />
        </StyledView>
        <StyledText className="text-3xl font-bold text-gray-800 mb-3">Five Minutes?</StyledText>
        <StyledText className="text-gray-500 mb-10 text-center">Connect with trusted friends when you need support</StyledText>

        <StyledView className="w-full space-y-4 mb-10">
          <StyledView className="bg-gray-100 p-5 rounded-xl">
            <StyledText className="font-bold text-gray-800 text-lg">Private & Secure</StyledText>
            <StyledText className="text-gray-500 mt-1">Your conversations stay between you and your trusted contacts</StyledText>
          </StyledView>
          <StyledView className="bg-gray-100 p-5 rounded-xl">
            <StyledText className="font-bold text-gray-800 text-lg">Small Circle</StyledText>
            <StyledText className="text-gray-500 mt-1">Connect with up to 4 trusted friends or family members</StyledText>
          </StyledView>
          <StyledView className="bg-gray-100 p-5 rounded-xl">
            <StyledText className="font-bold text-gray-800 text-lg">Quick Connect</StyledText>
            <StyledText className="text-gray-500 mt-1">Send a gentle nudge when you need someone to talk to</StyledText>
          </StyledView>
        </StyledView>

        <StyledView className="w-full space-y-4">
          <StyledTouchableOpacity className="w-full bg-purple-600 text-white font-semibold py-4 rounded-full flex-row items-center justify-center space-x-2">
            <StyledImage
              alt="Google logo"
              className="w-5 h-5"
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqpJC4ymqYJ9HEdEp3fGJhTXmIDZzMa65xw8ZYAy7DMEG5why8_MtN9cooaeNOYQq80BYIB5jChG6l9IdqtuQ3viW1e8PIIJGZqlTRBErNW7X-HcyNksBn9n9IhAfef3DtrZaI6rcq-WkRuyCEx9VPB5Z801GFaKTDOkORvjKxmXPaNXoNybChanIs7YUvbugmalXyHZkzph-Dxjd3PxvpIlFnFfNeoL_Q1AzbM6_Y6LyiZM33ct6-qgNaGsjIjYgcf9umzmYPibs' }}
            />
            <StyledText className="text-white">Get Started with Google</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity onPress={() => router.push('/login')} className="w-full bg-white border border-purple-600 text-purple-600 font-semibold py-4 rounded-full">
            <StyledText className="text-purple-600 text-center">Continue with Email</StyledText>
          </StyledTouchableOpacity>
        </StyledView>

        <StyledText className="mt-8 text-gray-500">
          Already have an account? <StyledText className="text-purple-600 font-semibold">Sign In</StyledText>
        </StyledText>
      </StyledView>
    </StyledSafeAreaView>
  );
}
