import { useEffect, useState } from "react";
import AuthContext from "./Authcontext";
import auth from "../Firebase/firebase.config";
import { createUserWithEmailAndPassword, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
const Authprovider = ({ children }) => {
    const providerGoogle = new GoogleAuthProvider();
    const providerGithub = new GithubAuthProvider();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const updateUser = (name, photo) => {
        setLoading(true)
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo
        })
    }
    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    const signOutUser = () => {
        setLoading(true)
        return signOut(auth);
    }
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (newUser) => {
            if (newUser) {
                setUser(newUser);
                setLoading(false);
            }else{
                setLoading(false);
            }
        })
        return () => {
            unSubscribe();
        };
    }, [])

    const signInwithGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, providerGoogle)
    }
    const signInWithGithub = () => {
        setLoading(true)
        return signInWithPopup(auth, providerGithub)
    }
    const userInfo = {
        user,
        createUser,
        updateUser,
        signInUser,
        signOutUser,
        setUser,
        signInwithGoogle,
        signInWithGithub,
        loading,
    }
    return (
        <AuthContext.Provider value={userInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovider;