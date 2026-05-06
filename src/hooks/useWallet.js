import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI, ROLES } from '../utils/contract';

export function useWallet() {
  const [account, setAccount]       = useState(null);
  const [contract, setContract]     = useState(null);
  const [userRole, setUserRole]     = useState(null);
  const [isLoading, setIsLoading]   = useState(false);
  const [error, setError]           = useState(null);
  const [chainId, setChainId]       = useState(null);

  const detectRole = useCallback(async (contractInstance, address) => {
    try {
      const MANUFACTURER_ROLE = ethers.keccak256(ethers.toUtf8Bytes("MANUFACTURER_ROLE"));
      const DISTRIBUTOR_ROLE  = ethers.keccak256(ethers.toUtf8Bytes("DISTRIBUTOR_ROLE"));
      const RETAILER_ROLE     = ethers.keccak256(ethers.toUtf8Bytes("RETAILER_ROLE"));
      const ADMIN_ROLE        = ethers.ZeroHash; // DEFAULT_ADMIN_ROLE

      const [isAdmin, isMfg, isDist, isRet] = await Promise.all([
        contractInstance.hasRole(ADMIN_ROLE, address),
        contractInstance.hasRole(MANUFACTURER_ROLE, address),
        contractInstance.hasRole(DISTRIBUTOR_ROLE, address),
        contractInstance.hasRole(RETAILER_ROLE, address),
      ]);

      if (isAdmin)  return ROLES.ADMIN;
      if (isMfg)    return ROLES.MANUFACTURER;
      if (isDist)   return ROLES.DISTRIBUTOR;
      if (isRet)    return ROLES.RETAILER;
      return ROLES.CUSTOMER;
    } catch {
      return ROLES.CUSTOMER;
    }
  }, []);

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setError("MetaMask not detected. Please install MetaMask.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider  = new ethers.BrowserProvider(window.ethereum);
      const signer    = await provider.getSigner();
      const network   = await provider.getNetwork();

      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      const role = await detectRole(contractInstance, accounts[0]);

      setAccount(accounts[0]);
      setContract(contractInstance);
      setUserRole(role);
      setChainId(network.chainId.toString());
    } catch (err) {
      setError(err.message || "Failed to connect wallet");
    } finally {
      setIsLoading(false);
    }
  }, [detectRole]);

  const disconnect = useCallback(() => {
    setAccount(null);
    setContract(null);
    setUserRole(null);
    setChainId(null);
  }, []);

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = async (accounts) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (contract) {
        const role = await detectRole(contract, accounts[0]);
        setAccount(accounts[0]);
        setUserRole(role);
      }
    };

    const handleChainChanged = () => window.location.reload();

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);
    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [contract, detectRole, disconnect]);

  return { account, contract, userRole, isLoading, error, chainId, connect, disconnect };
}
