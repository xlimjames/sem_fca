declare module 'sem-fca' {
    interface Credentials {
        email?: string;
        password?: string;
        appState?: any[];
        sessionToken?: string;
    }

    interface MessageOptions {
        threadID: string;
        message?: string;
        attachment?: any;
        sticker?: string;
    }

    interface ThreadInfo {
        id: string;
        name: string;
        type: 'user' | 'group';
        participants?: string[];
    }

    interface UserInfo {
        id: string;
        name: string;
        profilePicture?: string;
        email?: string;
    }

    interface MessageData {
        threadID: string;
        senderID: string;
        body?: string;
        attachments?: any[];
        timestamp?: number;
    }

    interface BoxLogOptions {
        title: string;
        description?: string;
        theme?: 'loaded' | 'configuration' | 'setup' | 'bot' | 'server' | 'start' | 'error' | 'errordesc' | 'default';
    }

    export function boxLog(title: string, theme?: string): void;
    export function boxLog(title: string, description: string, theme: string): void;

    export default class SemFCA {
        constructor(options?: Credentials);
        init(credentials: Credentials): Promise<void>;
        sendMessage(threadID: string, message: string): Promise<MessageData>;
        getThreadList(): Promise<ThreadInfo[]>;
        getUserInfo(userID: string): Promise<UserInfo>;
        listen(callback: (data: MessageData) => void): void;
        logout(): Promise<void>;
    }
}
