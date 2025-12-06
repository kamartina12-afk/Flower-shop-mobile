import * as LocalAuthentication from 'expo-local-authentication';

class BiometricService {
  async isAvailable(): Promise<boolean> {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      return compatible;
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return false;
    }
  }

  async isEnrolled(): Promise<boolean> {
    try {
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      return enrolled;
    } catch (error) {
      console.error('Error checking biometric enrollment:', error);
      return false;
    }
  }

  async getSupportedTypes(): Promise<string[]> {
    try {
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      return types.map((type) => {
        switch (type) {
          case LocalAuthentication.AuthenticationType.FINGERPRINT:
            return 'Fingerprint';
          case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
            return 'Face ID';
          case LocalAuthentication.AuthenticationType.IRIS:
            return 'Iris';
          default:
            return 'Biometric';
        }
      });
    } catch (error) {
      console.error('Error getting biometric types:', error);
      return [];
    }
  }

  async authenticate(reason: string = 'Authenticate to continue'): Promise<{
    success: boolean;
    error?: string;
  }> {
    try {
      const available = await this.isAvailable();
      if (!available) {
        return {
          success: false,
          error: 'Biometric authentication not available on this device',
        };
      }

      const enrolled = await this.isEnrolled();
      if (!enrolled) {
        return {
          success: false,
          error: 'No biometrics enrolled. Please set up Face ID or Touch ID in settings',
        };
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: reason,
        cancelLabel: 'Cancel',
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });

      if (result.success) {
        return { success: true };
      } else {
        return {
          success: false,
          error: result.error || 'Authentication failed',
        };
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
      return {
        success: false,
        error: 'Authentication error occurred',
      };
    }
  }

  async getBiometricName(): Promise<string> {
    const types = await this.getSupportedTypes();
    if (types.includes('Face ID')) return 'Face ID';
    if (types.includes('Fingerprint')) return 'Touch ID';
    return 'Biometric';
  }

  async quickLogin(): Promise<boolean> {
    const result = await this.authenticate('Log in to Flower Shop');
    return result.success;
  }

  async verifyBeforeAction(action: string): Promise<boolean> {
    const result = await this.authenticate(`Verify to ${action}`);
    return result.success;
  }
}

export const biometricService = new BiometricService();
