import { handle } from "hono/aws-lambda";
import { createSubjects, issuer } from "@openauthjs/openauth";
import { PasswordUI } from "@openauthjs/openauth/ui/password";
import { PasswordProvider } from "@openauthjs/openauth/provider/password";
import { object, string } from "valibot";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";


const subjects = createSubjects({
  user: object({
    email: string()
  })
});

const ses = new SESClient({ region: "af-south-1" });

const app = issuer({
  subjects,
  providers: {
    password: PasswordProvider({
      ...PasswordUI({
        copy: {
          error_email_taken: "This email is already taken."
        },
        sendCode: async (email, code) => {
          console.log("This is the code: ", code);
        }
      }),
      register: async (req, state, form, error) => {
        return new Response("Registration is disabled", { status: 403 });
      }
    })
  },
  async success(ctx, value) {
    if (value.provider === "password") {
      console.log(value);
    }
    return ctx.subject("user", {
      email: value.email
    });
  },
});


export const handler = handle(app);
