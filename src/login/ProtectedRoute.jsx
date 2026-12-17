function ProtectedRoute({ children }) {
    const { user, loading } = useContext(AuthContext)

    console.log('PROTECTED:', { user, loading })

    return <h1 style={{ color: 'red' }}>GUARD IS WORKING</h1>

    
}

export default ProtectedRoute