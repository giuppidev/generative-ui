import { afterEach,describe,expect,it } from 'vitest'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { createDemoMcpServer,MCP_UI_URI } from './mcp-app'

const closers:Array<()=>Promise<void>>=[]
afterEach(async()=>{await Promise.all(closers.splice(0).map(close=>close()))})
describe('MCP App contract',()=>{it('links the tool to a readable MCP Apps resource',async()=>{const server=createDemoMcpServer();const client=new Client({name:'test-host',version:'1.0.0'},{capabilities:{}});const[clientTransport,serverTransport]=InMemoryTransport.createLinkedPair();await server.connect(serverTransport);await client.connect(clientTransport);closers.push(()=>client.close(),()=>server.close());const tools=await client.listTools();const tool=tools.tools.find(item=>item.name==='show_status_card');expect(tool?._meta?.ui).toEqual({resourceUri:MCP_UI_URI});const resource=await client.readResource({uri:MCP_UI_URI});expect(resource.contents[0]).toMatchObject({uri:MCP_UI_URI,mimeType:'text/html;profile=mcp-app'});const result=await client.callTool({name:'show_status_card',arguments:{project:'Demo',health:'healthy'}});expect(result.isError).not.toBe(true)})})
