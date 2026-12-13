// Source comment. Editing it updates the explanation only.
// Keep restored account and role in React context. Save changes before publishing them so a failed storage write is visible to callers.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import { ApiError, request, restoreSession, saveSession, type Role, type Session } from './api';

// Assigns SessionContext from the expression shown. Edits change the value passed to later logic in this scope.
type SessionContext = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  session: Session | null;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  ready: boolean;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  call: <T>(action: string, data?: object) => Promise<T>;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  authenticate: (register: boolean, data: object) => Promise<void>;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  changeRole: (role: Role) => Promise<void>;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  logout: () => Promise<void>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};

// Assigns Context from the expression shown. Edits change the value passed to later logic in this scope.
const Context = createContext<SessionContext | null>(null);

// Defines SessionProvider. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function SessionProvider({ children }: { children: ReactNode }) {
  // Creates the session state and its setSession updater. Changing the initializer changes the first render and can affect form defaults.
  const [session, setSession] = useState<Session | null>(null);
  // Creates the ready state and its setReady updater. Changing the initializer changes the first render and can affect form defaults.
  const [ready, setReady] = useState(false);
  // Assigns current from the expression shown. Edits change the value passed to later logic in this scope.
  const current = useRef<Session | null>(null);

  // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
  useEffect(() => {
    // Assigns saved from the expression shown. Edits change the value passed to later logic in this scope.
    restoreSession().then(saved => { current.current = saved; setSession(saved); })
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      .catch(() => {}).finally(() => setReady(true));
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }, []);

  // useCallback reuses a callback until a dependency changes. Changing its input, options or callback changes the corresponding result.
  const update = useCallback(async (next: Session | null) => {
    // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
    await saveSession(next);
    // Assigns current from the expression shown. Edits change the value passed to later logic in this scope.
    current.current = next;
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setSession(next);
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }, []);

  // useCallback reuses a callback until a dependency changes. Changing its input, options or callback changes the corresponding result.
  const call = useCallback(async <T,>(action: string, data?: object) => {
    // Assigns active from the expression shown. Edits change the value passed to later logic in this scope.
    const active = current.current;
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    try {
      // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
      return await request<T>(active, action, data);
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    } catch (error) {
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (active && current.current?.token === active.token && error instanceof ApiError && error.status === 401) {
        // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
        await update(null);
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      }
      // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
      throw error;
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
  // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
  }, [update]);

  // Defines authenticate. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  async function authenticate(register: boolean, data: object) {
    // Assigns result from the expression shown. Edits change the value passed to later logic in this scope.
    const result = await request<Omit<Session, 'role'>>(null, register ? 'register' : 'login', data);
    // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
    await update({ ...result, role: 'penitip' });
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Defines changeRole. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  async function changeRole(role: Role) {
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (current.current) await update({ ...current.current, role });
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Defines logout. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  async function logout() {
    // Calls the PHP API to invalidate the current bearer token. Change the action or argument names only with the corresponding PHP handler.
    try { await call('logout'); } finally { await update(null); }
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Value sets controlled input value. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <Context.Provider value={{ session, ready, call, authenticate, changeRole, logout }}>{children}</Context.Provider>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines useSession. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function useSession() {
  // Assigns value from the expression shown. Edits change the value passed to later logic in this scope.
  const value = useContext(Context);
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!value) throw new Error('SessionProvider is required');
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return value;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
