import { describe, expect, it } from 'vitest'
import { POST } from './route'

function initializeRequest(id:number){
  return new Request('http://localhost/api/mcp',{
    method:'POST',
    headers:{accept:'application/json, text/event-stream','content-type':'application/json'},
    body:JSON.stringify({jsonrpc:'2.0',id,method:'initialize',params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'route-test',version:'1.0.0'}}})
  })
}

describe('MCP HTTP route',()=>{
  it('handles consecutive stateless requests with isolated transports',async()=>{
    const first=await POST(initializeRequest(1))
    const second=await POST(initializeRequest(2))

    expect(first.status).toBe(200)
    expect(second.status).toBe(200)
  })
})
