export default function LoadingSpinner() {
  return (
    <div className='flex h-24 items-center justify-center'>
      <div className='h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent' />
    </div>
  );
}
