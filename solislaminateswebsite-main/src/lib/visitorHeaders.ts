/**
 * Headers that tell the backend which visitor an API call is for, so its rate limits
 * apply per visitor instead of to the whole website (all calls come from this server).
 *
 * The backend only trusts x-client-ip when x-proxy-secret matches its own PROXY_SECRET,
 * so set the same PROXY_SECRET on both apps. Without it, nothing is sent.
 */
export function visitorHeaders(request: Request): Record<string, string> {
    const secret = process.env.PROXY_SECRET;
    if (!secret) return {};

    // The right-most X-Forwarded-For entry is the one added by the hosting proxy right in
    // front of this app, i.e. the real visitor. Entries further left can be faked by the visitor.
    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip =
        forwardedFor?.split(',').map((part) => part.trim()).filter(Boolean).pop() ||
        request.headers.get('x-real-ip')?.trim();

    if (!ip) return {};
    return { 'x-proxy-secret': secret, 'x-client-ip': ip };
}
