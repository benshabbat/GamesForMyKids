/**
 * ===============================================
 * UI Component Props Types - Clean Code & SOLID
 * ===============================================
 */

/**
 * Props ל-Google Analytics - עקרון Single Responsibility
 */
export interface GoogleAnalyticsProps {
  readonly GA_MEASUREMENT_ID: string;
}

/**
 * Props למסך טעינה - עקרון Single Responsibility
 */
export interface LoadingScreenProps {
  readonly message?: string;
  readonly showSpinner?: boolean;
  readonly onLoadingComplete?: (() => void) | undefined;
}
