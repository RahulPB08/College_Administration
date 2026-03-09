import api from './api';

const AuthService = {
    login: async (email, rollno, password) => {
        try {
            const response = await api.post('/student/login', {
                email,
                rollNumber: rollno,
                password
            });

            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('email', response.data.email);
                localStorage.setItem('rollNumber', response.data.rollno);
                localStorage.setItem('role', "student");

                window.dispatchEvent(new Event("authChange"));
                return true;
            }
            return false;
        } catch (error) {
            throw error;
        }
    },

    facultylogin: async (email, type, password) => {
        try {
            const response = await api.post('/faculty/login', {
                email,
                type: type,
                password
            });

            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('email', response.data.email);
                localStorage.setItem('type', response.data.type);
                localStorage.setItem('role', "faculty");
                window.dispatchEvent(new Event("authChange"));
                return true;
            }
            return false;
        } catch (error) {
            throw error;
        }
    },

    loginAdmin: async (email, type, password) => {
        try {
            const response = await api.post('/admin/login', {
                email,
                password,
                type
            });

            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('email', response.data.user.email);
                localStorage.setItem('role', 'admin');

                window.dispatchEvent(new Event("authChange"));
                return true;
            }

            return false;
        } catch (error) {
            throw error;
        }
    },

    isAuthenticated: () => {
        const token = localStorage.getItem('token');
        if (!token) return false;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.exp < Date.now() / 1000) {
                AuthService.logout();
                return false;
            }
            return true;
        } catch {
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        localStorage.removeItem('rollNumber');
        localStorage.removeItem('type');
        localStorage.removeItem('role');
        window.dispatchEvent(new Event("authChange"));
    },

    getUserDetails: () => {
        return {
            email: localStorage.getItem('email'),
            rollNumber: localStorage.getItem('rollNumber'),
            type: localStorage.getItem('type'),
            role: localStorage.getItem('role')
        };
    }
};

export default AuthService;
