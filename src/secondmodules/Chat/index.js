 export const getStyles = (colors) =>
  StyleSheet.create({
    chatItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: vs(12),
    },
    avatar: {
      width: s(45),
      height: s(45),
      borderRadius: s(25),
      marginRight: s(10),
    },
    name: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },
    message: {
      fontSize: fs(12),
      color: colors.textSecondary,
    },
    time: {
      fontSize: fs(10),
      color: colors.textSecondary,
    },
    messageBubble: {
      padding: s(10),
      borderRadius: s(12),
      marginBottom: vs(8),
      maxWidth: '70%',
    },
    myMessage: {
      alignSelf: 'flex-end',
      backgroundColor: colors.primary,
    },
    otherMessage: {
      alignSelf: 'flex-start',
      backgroundColor: colors.surface,
    },
    msgText: {
      color: '#000',
    },
    inputRow: {
      flexDirection: 'row',
      padding: s(10),
      borderTopWidth: 1,
      borderColor: colors.border,
    },
    input: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: s(8),
      paddingHorizontal: s(10),
    },
    sendBtn: {
      backgroundColor: colors.primary,
      paddingHorizontal: s(15),
      justifyContent: 'center',
      borderRadius: s(8),
      marginLeft: s(8),
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
    },
    calling: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 4,
    },
    buttonRow: {
      flexDirection: 'row',
      marginTop: vs(30),
    },
    endCall: {
      backgroundColor: 'red',
      padding: s(16),
      borderRadius: s(40),
    },
  })