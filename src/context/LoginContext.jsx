import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext()

const API = 'http://localhost:3002'

export async function request(method, path, body) {
    try {
        const res = await fetch(`${API}${path}`, {
            method,
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: body ? JSON.stringify(body) : undefined,
        })
        const data = await res.json()
        return { ok: res.ok, ...data }
    } catch (err) {
        console.error('Request failed:', err)
        return { ok: false, error: 'Server is not available' }
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [pending, setPending] = useState(null)   // { name, email, phone }
    const [loading, setLoading] = useState(true)   // пока спрашиваем сервер, кто мы

    // при загрузке страницы спрашиваем, помнит ли нас сервер
    useEffect(() => {
        request('GET', '/api/me').then(result => {
            if (result.ok) setUser(result.user)
            setLoading(false)
        })
    }, [])

    async function startSignUp({ name, email, phone, password }) {
        const result = await request('POST', '/api/register', { name, email, phone, password })

        if (result.ok) {
            setPending({ name, email, phone })
        }
        return result
    }

    async function verifyCode(code) {
        const result = await request('POST', '/api/register/verify', {
            email: pending.email,
            code,
        })

        if (result.ok) {
            // после регистрации сразу входим, нужен пароль, поэтому вход делается в Login
            setPending(null)
        }
        return result
    }

    async function signIn({ email, password }) {
        const result = await request('POST', '/api/login', { email, password })

        if (result.ok) {
            setUser(result.user)
        }
        return result
    }
    async function socialSignIn(provider, payload) {
    const result = await request('POST', `/api/auth/${provider}`, payload)

    if (result.ok) {
        setUser(result.user)
    }
    return result
}

    async function signOut() {
        await request('POST', '/api/logout')
        setUser(null)
    }

    async function deleteAccount(password) {
        const result = await request('DELETE', '/api/account', { password })

        if (result.ok) {
            setUser(null)
        }
        return result
    }

    function cancelSignUp() {
        setPending(null)
    }
    async function resendCode() {
    return request('POST', '/api/register/resend', { email: pending.email })
}

   return (
    <AuthContext.Provider value={{
        user,
        loading,
        pending,
        startSignUp,
        verifyCode,
        signIn,
        socialSignIn,
        signOut,
        deleteAccount,
        cancelSignUp,
        resendCode
    }}>
        {children}
    </AuthContext.Provider>
)
}