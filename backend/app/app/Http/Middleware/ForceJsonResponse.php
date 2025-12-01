<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class ForceJsonResponse
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next)
    {
        // Ép tất cả request thuộc nhóm API luôn nhận dạng là JSON
        $request->headers->set('Accept', 'application/json');

        $response = $next($request);

        // Đảm bảo response cũng có Content-Type: application/json
        if (method_exists($response, 'header')) {
            $response->header('Content-Type', 'application/json');
        }

        return $response;
    }
}
