import { View, Text, Image, TouchableOpacity, SafeAreaView, Modal } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledModal = styled(Modal);

const peers = [
  {
    name: 'Eleanor Vance',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjB8nO5w8hd87bytvDo6fa-6kE9JrwhEBnep3-3h-AWr7KSHeAwnwdcNgHKuSHO_wngOUIxSnAz-6hdBXp86jVh3v-oe6YEKSkWzubc4n6n_XB1iDdElakEXEm29MJeHuOeJUCghqLNiEsZfarpbegoZ-Z0slnx974YK0l-U8EG7ed4zICWcWXrOY1fWc2CvU0qKKjZZPslNQlziIn9y5uw3SWpApw_4K1RHP2yowfkXiV0YRnr72KvssEOkDE7WH0Mc_Ajbgeojs',
  },
  {
    name: 'Marcus Holloway',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBENNqAhph7_DEz9klpEIYGCl5AsfFjk9_uc_2fdItoAnzjQAwKxIwNMllhUoWXezfBnbgBzWCsZhe8kTHQGgaz25aUfpDYYT9CEAB2ZjAS4vnrBVJFAd6Txkmg7A_ptLeihDghKHWWb_u5AhjNO08clR1-LsR7jV1l26rYXDILMWsMm45m0kB7HJ-HsVb80O0b5z1ua2m5Bf-lkSMNerwNrTyE_jGLBA_lyYMp6E0QMbbtUu3yGR2TkGR4F7uoI2ClQpMiyYAxWDw',
  },
  {
    name: 'Chloe Decker',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr11475Jwa84R4CtzTTPGkHudVay9153m7UxqIRECfFE1-y2dwDPkYGZ2y5DbhFkJ5RL59-Iq-9UZ8AmPMRh0wSotS3EB1dnTNvmyCQdD433U9hG3kpc2TRXxy6bFdJOVsdUEJCwe6v-MDQRpqGE0ddO3rvQYgX6ogAUSPFySoQG-NB2i89sASY9REJQs2DdTrGo4GWzL4wCF4eBApkqiWIvRWPfrbUSmF4RqCEAlBt-YMX_dLJLAcHo5tFodGQb5aE_2akApoCGo',
  },
];

export default function SupportCircleScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPeer, setSelectedPeer] = useState(null);

  const handleSendSignal = (peer) => {
    setSelectedPeer(peer);
    setModalVisible(true);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StyledView className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between flex-row sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
        <StyledView className="flex size-12 shrink-0 items-center justify-start">
          <MaterialIcons name="diversity-3" size={30} />
        </StyledView>
        <StyledText className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">My Support Circle</StyledText>
        <StyledTouchableOpacity className="flex w-12 items-center justify-end">
          <StyledText className="text-primary-light dark:text-primary-light text-base font-bold leading-normal tracking-[0.015em] shrink-0">Edit</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
      <StyledView className="flex-1 px-4 pt-4 pb-8">
        <StyledText className="text-text-light dark:text-text-dark text-base font-normal leading-relaxed pb-6 text-center">
          Choose a trusted peer to send a signal for support. They will be notified that you need someone to talk to.
        </StyledText>
        <StyledView className="space-y-3">
          {peers.map((peer, index) => (
            <StyledView key={index} className="flex-row items-center gap-4 bg-white dark:bg-gray-800 p-4 min-h-14 justify-between rounded-xl shadow-sm">
              <StyledView className="flex-row items-center gap-4 flex-1">
                <StyledImage className="rounded-full h-12 w-12" source={{ uri: peer.avatar }} />
                <StyledText className="text-text-light dark:text-text-dark text-base font-medium leading-normal flex-1 truncate">{peer.name}</StyledText>
              </StyledView>
              <StyledTouchableOpacity onPress={() => handleSendSignal(peer)} className="flex min-w-[110px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-5 bg-primary text-gray-800 text-sm font-bold leading-normal w-fit hover:bg-opacity-90 transition-colors">
                <StyledText className="truncate">Send Signal</StyledText>
              </StyledTouchableOpacity>
            </StyledView>
          ))}
        </StyledView>
      </StyledView>
      <StyledModal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <StyledView className="flex-1 items-center justify-center bg-black/30 dark:bg-black/50 p-4">
          <StyledView className="bg-background-light dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-sm p-6 text-center">
            <StyledText className="text-lg font-bold text-text-light dark:text-text-dark">Confirm Signal</StyledText>
            <StyledText className="text-text-light dark:text-text-dark my-3">Are you sure you want to send a support signal to <StyledText className="font-semibold">{selectedPeer?.name}</StyledText>?</StyledText>
            <StyledView className="flex-row justify-center gap-3 mt-6">
              <StyledTouchableOpacity onPress={() => setModalVisible(false)} className="flex-1 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-4 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark text-base font-bold leading-normal hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                <StyledText className="truncate">Cancel</StyledText>
              </StyledTouchableOpacity>
              <StyledTouchableOpacity className="flex-1 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-4 bg-primary text-gray-800 text-base font-bold leading-normal hover:bg-opacity-90 transition-colors">
                <StyledText className="truncate">Yes, Send</StyledText>
              </StyledTouchableOpacity>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledModal>
    </StyledSafeAreaView>
  );
}
