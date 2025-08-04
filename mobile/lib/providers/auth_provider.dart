import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart';
import '../services/auth_service.dart';

// Auth service provider
final authServiceProvider = Provider<AuthService>((ref) {
  return AuthService();
});

// Current user provider
final currentUserProvider = StreamProvider<User?>((ref) {
  return ref.watch(authServiceProvider).authStateChanges;
});

// User profile provider
final userProfileProvider = StreamProvider<UserProfile?>((ref) {
  return ref.watch(authServiceProvider).userProfileStream;
});

// Auth state provider (combines user and profile)
final authStateProvider = Provider<AsyncValue<AuthState>>((ref) {
  final userAsync = ref.watch(currentUserProvider);
  final profileAsync = ref.watch(userProfileProvider);

  return userAsync.when(
    data: (user) {
      if (user == null) {
        return const AsyncValue.data(AuthState.unauthenticated());
      }
      
      return profileAsync.when(
        data: (profile) => AsyncValue.data(AuthState.authenticated(user, profile)),
        loading: () => const AsyncValue.loading(),
        error: (error, stack) => AsyncValue.error(error, stack),
      );
    },
    loading: () => const AsyncValue.loading(),
    error: (error, stack) => AsyncValue.error(error, stack),
  );
});

// Auth state class
class AuthState {
  final User? user;
  final UserProfile? profile;
  final bool isAuthenticated;

  const AuthState._({
    this.user,
    this.profile,
    required this.isAuthenticated,
  });

  const AuthState.authenticated(this.user, this.profile) : isAuthenticated = true;
  const AuthState.unauthenticated() : user = null, profile = null, isAuthenticated = false;

  bool get isOwner => profile?.role == 'owner';
  bool get isTenant => profile?.role == 'tenant';
  bool get isAdmin => profile?.role == 'admin';
}
