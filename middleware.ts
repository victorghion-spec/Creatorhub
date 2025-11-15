import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Em produção, você pode adicionar lógica de autenticação aqui
  // Por enquanto, a autenticação é gerenciada no cliente
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/browse/:path*',
    '/watch/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/requests/:path*',
  ],
}


