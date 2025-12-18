declare module "sem-fca" {
    export interface MessagingOptions {
        attachment?: any;
        url?: string;
        sticker?: string;
        emoji?: string;
        emojiSize?: string;
        body?: string;
        mentions?: any;
        location?: any;
    }

    export interface UserInfo {
        id: string;
        name: string;
        firstName: string;
        lastName?: string;
        profileUrl: string;
        profilePicture: string;
        gender: string;
        isFriend: boolean;
        isBirthday: boolean;
    }

    export interface ThreadInfo {
        threadID: string;
        name: string;
        participants: string[];
        messageCount: number;
        timestamp: number;
    }

    export interface MessageInfo {
        success: boolean;
        threadID: string;
        message?: string;
        messageID?: string;
        timestamp: number;
    }

    export interface AppState {
        key: string;
        value: string;
        domain: string;
        path: string;
        expires?: number;
    }

    export interface SemFCAOptions {
        userAgent?: string;
        timeout?: number;
    }

    export function boxLog(title: string, theme?: string): void;
    export function boxLog(title: string, description: string, theme: string): void;

    export default class SemFCA {
        constructor(options?: SemFCAOptions);
        isLoggedIn: boolean;
        userID?: string;

        login(email: string, password: string, appState?: AppState[]): Promise<{ success: boolean; userID: string }>;
        logout(): Promise<{ success: boolean }>;
        getAppState(): AppState[];
        setAppState(appState: AppState[]): void;
        getCurrentUserID(): Promise<string>;
        getCurrentUser(): Promise<UserInfo>;

        messaging: {
            sendMessage(threadID: string, message: string | { body: string }, options?: MessagingOptions): Promise<MessageInfo>;
            editMessage(messageID: string, newText: string, threadID?: string): Promise<{ success: boolean; messageID: string; newText: string }>;
            unsendMessage(messageID: string): Promise<{ success: boolean; messageID: string }>;
            markAsRead(threadID: string): Promise<{ success: boolean }>;
            markAsSeen(threadID: string): Promise<{ success: boolean }>;
            sendTypingIndicator(threadID: string, state?: boolean): Promise<{ success: boolean }>;
            setMessageReaction(messageID: string, reaction: string): Promise<{ success: boolean }>;
            sendSticker(threadID: string, stickerID: string): Promise<{ success: boolean }>;
            shareURL(threadID: string, url: string, title?: string, description?: string): Promise<{ success: boolean }>;
            setCustomNickname(threadID: string, nickname: string, userID: string): Promise<{ success: boolean }>;
            setThreadColor(threadID: string, color: string): Promise<{ success: boolean }>;
            setThreadEmoji(threadID: string, emoji: string): Promise<{ success: boolean }>;
        };

        threads: {
            getThreadList(limit?: number, offset?: number): Promise<{ success: boolean; threads: ThreadInfo[] }>;
            getThreadInfo(threadID: string): Promise<ThreadInfo>;
            getThreadHistory(threadID: string, limit?: number, timestamp?: number): Promise<{ threadID: string; messages: any[]; hasMore: boolean }>;
            muteThread(threadID: string, muteSeconds?: number): Promise<{ success: boolean }>;
            unmuteThread(threadID: string): Promise<{ success: boolean }>;
            archiveThread(threadID: string): Promise<{ success: boolean }>;
            unarchiveThread(threadID: string): Promise<{ success: boolean }>;
            deleteThread(threadID: string): Promise<{ success: boolean }>;
            leaveThread(threadID: string): Promise<{ success: boolean }>;
            pinThread(threadID: string): Promise<{ success: boolean }>;
            unpinThread(threadID: string): Promise<{ success: boolean }>;
            addUserToGroup(threadID: string, userID: string): Promise<{ success: boolean }>;
            removeUserFromGroup(threadID: string, userID: string): Promise<{ success: boolean }>;
        };

        users: {
            getUserInfo(userID: string): Promise<UserInfo>;
            getUsersInfo(userIDs: string[]): Promise<{ [key: string]: UserInfo }>;
            getBlockedUsers(): Promise<string[]>;
            blockUser(userID: string): Promise<{ success: boolean }>;
            unblockUser(userID: string): Promise<{ success: boolean }>;
            addFriend(userID: string): Promise<{ success: boolean }>;
            removeFriend(userID: string): Promise<{ success: boolean }>;
            followUser(userID: string): Promise<{ success: boolean }>;
            unfollowUser(userID: string): Promise<{ success: boolean }>;
        };

        posting: {
            createPost(content: string, options?: any): Promise<{ success: boolean; postID: string }>;
            deletePost(postID: string): Promise<{ success: boolean }>;
            sharePost(postID: string, threadID: string, message?: string): Promise<{ success: boolean }>;
            likePost(postID: string): Promise<{ success: boolean }>;
            unlikePost(postID: string): Promise<{ success: boolean }>;
            commentOnPost(postID: string, comment: string): Promise<{ success: boolean; commentID: string }>;
            deleteComment(commentID: string): Promise<{ success: boolean }>;
            createStory(content: string, options?: any): Promise<{ success: boolean; storyID: string }>;
            deleteStory(storyID: string): Promise<{ success: boolean }>;
        };
    }
}
