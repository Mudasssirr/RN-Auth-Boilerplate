import { showMessage } from 'react-native-flash-message';

export const notify = {
    success: (title: string, description: string = '') => {
        showMessage({
            message: title,
            description: description,
            type: 'success',
            icon: 'success',
            duration: 3000,
        });
    },
    
    error: (title: string, description: string = '') => {
        showMessage({
            message: title,
            description: description,
            type: 'danger',
            icon: 'danger',
            duration: 4000,
        });
    },

    info: (title: string, description: string = '') => {
        showMessage({
            message: title,
            description: description,
            type: 'info',
            icon: 'info',
            duration: 3000,
        });
    }
};