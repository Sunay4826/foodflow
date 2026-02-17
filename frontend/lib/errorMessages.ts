export function toFriendlyError(error: unknown): string {
  const raw =
    typeof error === 'string'
      ? error
      : typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message || '')
        : 'Something went wrong. Please try again.';

  const message = raw.toLowerCase();

  if (message.includes('invalid credentials')) return 'Invalid email or password.';
  if (message.includes('email already exists')) return 'This email is already registered.';
  if (message.includes('insufficient role')) return 'You do not have permission for this action.';
  if (message.includes('managers and members can order only inside their country')) {
    return 'You can place orders only for restaurants in your assigned country.';
  }
  if (message.includes('cross-country order access is forbidden')) {
    return 'You cannot modify orders from another country.';
  }
  if (message.includes('only created orders can be checked out')) {
    return 'Only orders with status CREATED can be checked out.';
  }
  if (message.includes('only created orders can be cancelled')) {
    return 'Only orders with status CREATED can be cancelled.';
  }
  if (message.includes('no valid menu items were provided')) {
    return 'Your cart has invalid items. Please clear cart and add items again.';
  }
  if (message.includes('some menu items do not exist')) {
    return 'Some selected menu items are no longer available. Please refresh and try again.';
  }
  if (message.includes('forbidden')) return 'Action forbidden for your role or country.';

  return raw.replace('apolloerror:', '').trim() || 'Something went wrong. Please try again.';
}
