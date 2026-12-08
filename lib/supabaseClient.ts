import { createClient, SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export const getSupabase = () => {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // اگر در زمان بیلد متغیرها نبودند، یک کلاینت ساختگی بده تا ارور نده
  if (!url || !anonKey) {
    return {
      auth: {
        getSession: async () => ({ data: { session: null } }),
        getUser: async () => ({ data: { user: null } }),
        signOut: async () => {},
      },
      from: () => ({
        insert: async () => ({}),
        select: () => ({
          eq: () => ({ order: async () => ({ data: [], error: null }) }),
        }),
      }),
    } as unknown as SupabaseClient;
  }

  // اگر متغیرها بودند، کلاینت واقعی رو بساز
  client = createClient(url, anonKey);
  return client;
};

// !-----------------------------------------------------
// import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);
// -----------------------------------------
// import { createClient, SupabaseClient } from "@supabase/supabase-js";

// let client: SupabaseClient | null = null;

// export const getSupabase = () => {
//   // ۱. اگر کلاینت قبلاً ساخته شده، همان را برگردان
//   if (client) return client;

//   // ۲. خواندن متغیرها
//   const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
//   const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

//   // ۳. اگر متغیرها در زمان Build وجود نداشتند، یک کلاینت ساختگی برمی‌گردانیم تا بیلد کرش نکند
//   if (!url || !anonKey) {
//     console.warn(
//       "⚠️ Supabase environment variables are missing during build. This is expected during static generation.",
//     );
//     // یک آبجکت خالی برگردان تا خطای "supabaseUrl is required" رخ ندهد
//     return {
//       auth: { getSession: async () => ({ data: { session: null } }) },
//       from: () => ({ insert: async () => ({}) }),
//     } as unknown as SupabaseClient;
//   }

//   // ۴. در غیر این صورت، کلاینت واقعی را بساز
//   client = createClient(url, anonKey);
//   return client;
// };
