import type { Metadata } from 'next';
import SuccessContent from './SuccessContent';

// Only reached after paying, so it stays out of search results
export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
    return <SuccessContent />;
}
