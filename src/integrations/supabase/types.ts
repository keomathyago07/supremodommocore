export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agenda_previsoes: {
        Row: {
          ativo: boolean
          created_at: string
          horario: string
          ultima_execucao: string | null
          ultimo_resumo: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          horario?: string
          ultima_execucao?: string | null
          ultimo_resumo?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          horario?: string
          ultima_execucao?: string | null
          ultimo_resumo?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_memory: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          lottery: string
          memory_type: string
          updated_at: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          lottery: string
          memory_type: string
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          lottery?: string
          memory_type?: string
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: []
      }
      alertas_atraso: {
        Row: {
          atraso: number
          concurso_referencia: number | null
          criado_em: string
          hash: string
          id: string
          loteria: string
          notificado: boolean
          numero: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atraso: number
          concurso_referencia?: number | null
          criado_em?: string
          hash: string
          id?: string
          loteria: string
          notificado?: boolean
          numero: number
          user_id: string
        }
        Update: {
          atraso?: number
          concurso_referencia?: number | null
          criado_em?: string
          hash?: string
          id?: string
          loteria?: string
          notificado?: boolean
          numero?: number
          user_id?: string
        }
        Relationships: []
      }
      alertas_dedupe: {
        Row: {
          criado_em: string
          hash: string
          loteria: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          hash: string
          loteria: string
          tipo?: string
        }
        Update: {
          criado_em?: string
          hash?: string
          loteria?: string
          tipo?: string
        }
        Relationships: []
      }
      api_tokens: {
        Row: {
          created_at: string
          id: string
          is_valid: boolean | null
          last_sync_at: string | null
          provider: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_valid?: boolean | null
          last_sync_at?: string | null
          provider?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_valid?: boolean | null
          last_sync_at?: string | null
          provider?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      apostas_confirmadas: {
        Row: {
          aposta_pendente_id: string | null
          colunas_supersete: Json | null
          concurso: number | null
          concurso_invalido: boolean
          concurso_verificado: number | null
          created_at: string | null
          custo_aposta: number
          data_sorteio: string | null
          data_sorteio_alvo: string | null
          descricao_faixa: string | null
          dominancia: number
          faixas_premio: Json | null
          horario_confirmacao: string
          id: string
          loteria: string
          mes_da_sorte: string | null
          numeros: number[]
          numeros_invertido: number[] | null
          numeros_sorteados: number[] | null
          pontos_acertados: number | null
          precisao: number
          qtd_numeros_esperada: number
          range_max: number
          range_min: number
          score_qualidade: number | null
          status_verificacao: string
          time_timemania: string | null
          tipo_jogo: string | null
          trevos_maismilionaria: number[] | null
          user_id: string
          valor_premio: number | null
        }
        ComputedFields: never
        Insert: {
          aposta_pendente_id?: string | null
          colunas_supersete?: Json | null
          concurso?: number | null
          concurso_invalido?: boolean
          concurso_verificado?: number | null
          created_at?: string | null
          custo_aposta?: number
          data_sorteio?: string | null
          data_sorteio_alvo?: string | null
          descricao_faixa?: string | null
          dominancia?: number
          faixas_premio?: Json | null
          horario_confirmacao?: string
          id?: string
          loteria: string
          mes_da_sorte?: string | null
          numeros: number[]
          numeros_invertido?: number[] | null
          numeros_sorteados?: number[] | null
          pontos_acertados?: number | null
          precisao?: number
          qtd_numeros_esperada?: number
          range_max?: number
          range_min?: number
          score_qualidade?: number | null
          status_verificacao?: string
          time_timemania?: string | null
          tipo_jogo?: string | null
          trevos_maismilionaria?: number[] | null
          user_id: string
          valor_premio?: number | null
        }
        Update: {
          aposta_pendente_id?: string | null
          colunas_supersete?: Json | null
          concurso?: number | null
          concurso_invalido?: boolean
          concurso_verificado?: number | null
          created_at?: string | null
          custo_aposta?: number
          data_sorteio?: string | null
          data_sorteio_alvo?: string | null
          descricao_faixa?: string | null
          dominancia?: number
          faixas_premio?: Json | null
          horario_confirmacao?: string
          id?: string
          loteria?: string
          mes_da_sorte?: string | null
          numeros?: number[]
          numeros_invertido?: number[] | null
          numeros_sorteados?: number[] | null
          pontos_acertados?: number | null
          precisao?: number
          qtd_numeros_esperada?: number
          range_max?: number
          range_min?: number
          score_qualidade?: number | null
          status_verificacao?: string
          time_timemania?: string | null
          tipo_jogo?: string | null
          trevos_maismilionaria?: number[] | null
          user_id?: string
          valor_premio?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "apostas_confirmadas_aposta_pendente_id_fkey"
            columns: ["aposta_pendente_id"]
            isOneToOne: false
            referencedRelation: "apostas_pendentes"
            referencedColumns: ["id"]
          },
        ]
      }
      apostas_pendentes: {
        Row: {
          colunas_supersete: Json | null
          concurso: number | null
          concurso_invalido: boolean
          created_at: string | null
          criterios_atendidos: Json | null
          data_sorteio_alvo: string | null
          dominancia: number
          horario_envio: string
          id: string
          loteria: string
          mes_da_sorte: string | null
          numeros: number[]
          numeros_invertido: number[] | null
          precisao: number
          score_qualidade: number | null
          status: string
          time_timemania: string | null
          tipo_jogo: string | null
          trevos_maismilionaria: number[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          colunas_supersete?: Json | null
          concurso?: number | null
          concurso_invalido?: boolean
          created_at?: string | null
          criterios_atendidos?: Json | null
          data_sorteio_alvo?: string | null
          dominancia?: number
          horario_envio?: string
          id?: string
          loteria: string
          mes_da_sorte?: string | null
          numeros: number[]
          numeros_invertido?: number[] | null
          precisao?: number
          score_qualidade?: number | null
          status?: string
          time_timemania?: string | null
          tipo_jogo?: string | null
          trevos_maismilionaria?: number[] | null
          user_id: string
        }
        Update: {
          colunas_supersete?: Json | null
          concurso?: number | null
          concurso_invalido?: boolean
          created_at?: string | null
          criterios_atendidos?: Json | null
          data_sorteio_alvo?: string | null
          dominancia?: number
          horario_envio?: string
          id?: string
          loteria?: string
          mes_da_sorte?: string | null
          numeros?: number[]
          numeros_invertido?: number[] | null
          precisao?: number
          score_qualidade?: number | null
          status?: string
          time_timemania?: string | null
          tipo_jogo?: string | null
          trevos_maismilionaria?: number[] | null
          user_id?: string
        }
        Relationships: []
      }
      backtesting_resultados: {
        Row: {
          criado_em: string | null
          data_teste: string | null
          detalhes: Json | null
          id: string
          loteria: string | null
          media_acertos: number | null
          modelo_versao: string | null
          n_concursos_test: number | null
          roi_estimado: number | null
          taxa_premiacao: number | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string | null
          data_teste?: string | null
          detalhes?: Json | null
          id?: string
          loteria?: string | null
          media_acertos?: number | null
          modelo_versao?: string | null
          n_concursos_test?: number | null
          roi_estimado?: number | null
          taxa_premiacao?: number | null
        }
        Update: {
          criado_em?: string | null
          data_teste?: string | null
          detalhes?: Json | null
          id?: string
          loteria?: string | null
          media_acertos?: number | null
          modelo_versao?: string | null
          n_concursos_test?: number | null
          roi_estimado?: number | null
          taxa_premiacao?: number | null
        }
        Relationships: []
      }
      bets: {
        Row: {
          checked_at: string | null
          concurso: number
          confidence: number
          confirmed_at: string | null
          created_at: string
          draw_numbers: number[] | null
          hits: number | null
          id: string
          lottery: string
          numbers: number[]
          prize_amount: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string | null
          concurso: number
          confidence?: number
          confirmed_at?: string | null
          created_at?: string
          draw_numbers?: number[] | null
          hits?: number | null
          id?: string
          lottery: string
          numbers: number[]
          prize_amount?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          checked_at?: string | null
          concurso?: number
          confidence?: number
          confirmed_at?: string | null
          created_at?: string
          draw_numbers?: number[] | null
          hits?: number | null
          id?: string
          lottery?: string
          numbers?: number[]
          prize_amount?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ciclos_espectrais: {
        Row: {
          amplitude: number | null
          atualizado: string | null
          ciclo_medio: number | null
          fase_atual: number | null
          loteria: string
          numero: number
          prob_proximo: number | null
        }
        ComputedFields: never
        Insert: {
          amplitude?: number | null
          atualizado?: string | null
          ciclo_medio?: number | null
          fase_atual?: number | null
          loteria: string
          numero: number
          prob_proximo?: number | null
        }
        Update: {
          amplitude?: number | null
          atualizado?: string | null
          ciclo_medio?: number | null
          fase_atual?: number | null
          loteria?: string
          numero?: number
          prob_proximo?: number | null
        }
        Relationships: []
      }
      correlacoes_numeros: {
        Row: {
          atualizado: string | null
          confianca: number | null
          lift: number | null
          loteria: string
          num_a: number
          num_b: number
          suporte: number | null
        }
        ComputedFields: never
        Insert: {
          atualizado?: string | null
          confianca?: number | null
          lift?: number | null
          loteria: string
          num_a: number
          num_b: number
          suporte?: number | null
        }
        Update: {
          atualizado?: string | null
          confianca?: number | null
          lift?: number | null
          loteria?: string
          num_a?: number
          num_b?: number
          suporte?: number | null
        }
        Relationships: []
      }
      cron_keys: {
        Row: {
          chave: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          chave?: string
          nome: string
        }
        Update: {
          chave?: string
          nome?: string
        }
        Relationships: []
      }
      engine_config_supremo: {
        Row: {
          loteria: string
          peso_lstm: number
          peso_mcmc: number
          peso_stacking: number
          timeout_lstm_ms: number
          timeout_mcmc_ms: number
          timeout_stacking_ms: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          loteria: string
          peso_lstm?: number
          peso_mcmc?: number
          peso_stacking?: number
          timeout_lstm_ms?: number
          timeout_mcmc_ms?: number
          timeout_stacking_ms?: number
          updated_at?: string
        }
        Update: {
          loteria?: string
          peso_lstm?: number
          peso_mcmc?: number
          peso_stacking?: number
          timeout_lstm_ms?: number
          timeout_mcmc_ms?: number
          timeout_stacking_ms?: number
          updated_at?: string
        }
        Relationships: []
      }
      envio_previsoes_log: {
        Row: {
          aposta_id: string | null
          created_at: string
          data_envio: string
          detalhe: string | null
          id: string
          loteria: string
          numeros: number[] | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aposta_id?: string | null
          created_at?: string
          data_envio: string
          detalhe?: string | null
          id?: string
          loteria: string
          numeros?: number[] | null
          status: string
          user_id: string
        }
        Update: {
          aposta_id?: string | null
          created_at?: string
          data_envio?: string
          detalhe?: string | null
          id?: string
          loteria?: string
          numeros?: number[] | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      execucoes_operacionais: {
        Row: {
          conferidas: number
          created_at: string
          detalhe: string | null
          duracao_ms: number
          id: string
          modulo: string
          origem: string
          pendentes: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conferidas?: number
          created_at?: string
          detalhe?: string | null
          duracao_ms?: number
          id?: string
          modulo: string
          origem: string
          pendentes?: number
          status: string
          user_id: string
        }
        Update: {
          conferidas?: number
          created_at?: string
          detalhe?: string | null
          duracao_ms?: number
          id?: string
          modulo?: string
          origem?: string
          pendentes?: number
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      financeiro_premiacoes: {
        Row: {
          acertos: number
          aposta_confirmada_id: string | null
          concurso: number | null
          created_at: string | null
          data_lancamento: string
          descricao_faixa: string | null
          id: string
          loteria: string
          numeros_apostados: number[]
          numeros_sorteados: number[] | null
          observacoes: string | null
          status_pagamento: string
          user_id: string
          valor_bruto: number
          valor_liquido: number
        }
        ComputedFields: never
        Insert: {
          acertos?: number
          aposta_confirmada_id?: string | null
          concurso?: number | null
          created_at?: string | null
          data_lancamento?: string
          descricao_faixa?: string | null
          id?: string
          loteria: string
          numeros_apostados: number[]
          numeros_sorteados?: number[] | null
          observacoes?: string | null
          status_pagamento?: string
          user_id: string
          valor_bruto?: number
          valor_liquido?: number
        }
        Update: {
          acertos?: number
          aposta_confirmada_id?: string | null
          concurso?: number | null
          created_at?: string | null
          data_lancamento?: string
          descricao_faixa?: string | null
          id?: string
          loteria?: string
          numeros_apostados?: number[]
          numeros_sorteados?: number[] | null
          observacoes?: string | null
          status_pagamento?: string
          user_id?: string
          valor_bruto?: number
          valor_liquido?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_premiacoes_aposta_confirmada_id_fkey"
            columns: ["aposta_confirmada_id"]
            isOneToOne: false
            referencedRelation: "apostas_confirmadas"
            referencedColumns: ["id"]
          },
        ]
      }
      fontes_loterias: {
        Row: {
          api_url: string
          loteria: string
          pagina_url: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_url: string
          loteria: string
          pagina_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_url?: string
          loteria?: string
          pagina_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gate_config: {
        Row: {
          auto_approve: boolean
          created_at: string
          id: string
          min_confidence: number
          notify_on_gate: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_approve?: boolean
          created_at?: string
          id?: string
          min_confidence?: number
          notify_on_gate?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_approve?: boolean
          created_at?: string
          id?: string
          min_confidence?: number
          notify_on_gate?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gate_history: {
        Row: {
          concurso: number
          confidence: number
          created_at: string
          found_at: string
          gate_status: string
          id: string
          lottery: string
          numbers: number[]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          concurso: number
          confidence: number
          created_at?: string
          found_at?: string
          gate_status?: string
          id?: string
          lottery: string
          numbers: number[]
          user_id: string
        }
        Update: {
          concurso?: number
          confidence?: number
          created_at?: string
          found_at?: string
          gate_status?: string
          id?: string
          lottery?: string
          numbers?: number[]
          user_id?: string
        }
        Relationships: []
      }
      god_core_events: {
        Row: {
          created_at: string
          id: string
          mensagem: string
          modulo: string | null
          payload: Json | null
          severidade: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mensagem: string
          modulo?: string | null
          payload?: Json | null
          severidade?: string
          tipo: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          mensagem?: string
          modulo?: string | null
          payload?: Json | null
          severidade?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      god_core_heartbeats: {
        Row: {
          ciclos: number | null
          created_at: string
          id: string
          latencia_ms: number | null
          mensagem: string | null
          modulo: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ciclos?: number | null
          created_at?: string
          id?: string
          latencia_ms?: number | null
          mensagem?: string | null
          modulo: string
          status: string
          user_id?: string
        }
        Update: {
          ciclos?: number | null
          created_at?: string
          id?: string
          latencia_ms?: number | null
          mensagem?: string | null
          modulo?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      god_core_notifications: {
        Row: {
          created_at: string
          event_id: string | null
          id: string
          lida: boolean
          mensagem: string
          severidade: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id?: string | null
          id?: string
          lida?: boolean
          mensagem: string
          severidade?: string
          titulo: string
          user_id?: string
        }
        Update: {
          created_at?: string
          event_id?: string | null
          id?: string
          lida?: boolean
          mensagem?: string
          severidade?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      ia_config: {
        Row: {
          active_level: string
          created_at: string
          custom_goals: NonNullable<Json>
          device_id: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_level?: string
          created_at?: string
          custom_goals?: NonNullable<Json>
          device_id?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active_level?: string
          created_at?: string
          custom_goals?: NonNullable<Json>
          device_id?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ingest_jobs: {
        Row: {
          job: string
          last_run_at: string | null
          last_status: string | null
          last_summary: Json | null
          lease_until: string
          pause_reason: string | null
          paused: boolean
          runs_total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          job: string
          last_run_at?: string | null
          last_status?: string | null
          last_summary?: Json | null
          lease_until?: string
          pause_reason?: string | null
          paused?: boolean
          runs_total?: number
          updated_at?: string
        }
        Update: {
          job?: string
          last_run_at?: string | null
          last_status?: string | null
          last_summary?: Json | null
          lease_until?: string
          pause_reason?: string | null
          paused?: boolean
          runs_total?: number
          updated_at?: string
        }
        Relationships: []
      }
      loterias_calendario: {
        Row: {
          dias_semana: number[]
          hora_sorteio: string
          loteria: string
          qtd_dezenas_total: number
          threshold_atraso: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          dias_semana: number[]
          hora_sorteio?: string
          loteria: string
          qtd_dezenas_total?: number
          threshold_atraso?: number
          updated_at?: string
        }
        Update: {
          dias_semana?: number[]
          hora_sorteio?: string
          loteria?: string
          qtd_dezenas_total?: number
          threshold_atraso?: number
          updated_at?: string
        }
        Relationships: []
      }
      notificacoes: {
        Row: {
          corpo: string | null
          criado_em: string
          emoji: string | null
          id: string
          lido: boolean
          loteria: string | null
          loteria_nome: string | null
          prioridade: string | null
          tipo: string
          titulo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          corpo?: string | null
          criado_em?: string
          emoji?: string | null
          id?: string
          lido?: boolean
          loteria?: string | null
          loteria_nome?: string | null
          prioridade?: string | null
          tipo: string
          titulo: string
          user_id?: string | null
        }
        Update: {
          corpo?: string | null
          criado_em?: string
          emoji?: string | null
          id?: string
          lido?: boolean
          loteria?: string | null
          loteria_nome?: string | null
          prioridade?: string | null
          tipo?: string
          titulo?: string
          user_id?: string | null
        }
        Relationships: []
      }
      previsao_acumulo: {
        Row: {
          concurso_alvo: number
          confianca: number | null
          criado_em: string | null
          estrategia: string | null
          loteria: string
          prob_acumulo: number | null
          prob_ganhador: number | null
        }
        ComputedFields: never
        Insert: {
          concurso_alvo: number
          confianca?: number | null
          criado_em?: string | null
          estrategia?: string | null
          loteria: string
          prob_acumulo?: number | null
          prob_ganhador?: number | null
        }
        Update: {
          concurso_alvo?: number
          confianca?: number | null
          criado_em?: string | null
          estrategia?: string | null
          loteria?: string
          prob_acumulo?: number | null
          prob_ganhador?: number | null
        }
        Relationships: []
      }
      proximo_concurso: {
        Row: {
          atualizado_em: string
          concurso_atual: number
          data_proxima: string | null
          loteria: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          concurso_atual: number
          data_proxima?: string | null
          loteria: string
        }
        Update: {
          atualizado_em?: string
          concurso_atual?: number
          data_proxima?: string | null
          loteria?: string
        }
        Relationships: []
      }
      regimes_hmm: {
        Row: {
          concurso: number
          detectado_em: string | null
          loteria: string
          numeros_scores: Json | null
          probabilidade: number | null
          regime_id: number
          regime_nome: string | null
        }
        ComputedFields: never
        Insert: {
          concurso: number
          detectado_em?: string | null
          loteria: string
          numeros_scores?: Json | null
          probabilidade?: number | null
          regime_id: number
          regime_nome?: string | null
        }
        Update: {
          concurso?: number
          detectado_em?: string | null
          loteria?: string
          numeros_scores?: Json | null
          probabilidade?: number | null
          regime_id?: number
          regime_nome?: string | null
        }
        Relationships: []
      }
      result_checks: {
        Row: {
          bet_numbers: number[]
          checked_at: string
          concurso: number
          created_at: string
          data_concurso: string | null
          draw_numbers: number[]
          hits: number
          id: string
          lottery: string
          matched_numbers: number[]
          premiacao: Json | null
          prize_tier: string | null
          prize_value: number | null
          total_winners: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bet_numbers?: number[]
          checked_at?: string
          concurso: number
          created_at?: string
          data_concurso?: string | null
          draw_numbers?: number[]
          hits?: number
          id?: string
          lottery: string
          matched_numbers?: number[]
          premiacao?: Json | null
          prize_tier?: string | null
          prize_value?: number | null
          total_winners?: number | null
          user_id: string
        }
        Update: {
          bet_numbers?: number[]
          checked_at?: string
          concurso?: number
          created_at?: string
          data_concurso?: string | null
          draw_numbers?: number[]
          hits?: number
          id?: string
          lottery?: string
          matched_numbers?: number[]
          premiacao?: Json | null
          prize_tier?: string | null
          prize_value?: number | null
          total_winners?: number | null
          user_id?: string
        }
        Relationships: []
      }
      resultados_sorteios: {
        Row: {
          acumulado: boolean | null
          concurso: number
          created_at: string | null
          data_apuracao: string | null
          dezenas: number[]
          id: string
          loteria: string
          raw_response: Json | null
          valor_proximo: number | null
        }
        ComputedFields: never
        Insert: {
          acumulado?: boolean | null
          concurso: number
          created_at?: string | null
          data_apuracao?: string | null
          dezenas: number[]
          id?: string
          loteria: string
          raw_response?: Json | null
          valor_proximo?: number | null
        }
        Update: {
          acumulado?: boolean | null
          concurso?: number
          created_at?: string | null
          data_apuracao?: string | null
          dezenas?: number[]
          id?: string
          loteria?: string
          raw_response?: Json | null
          valor_proximo?: number | null
        }
        Relationships: []
      }
      scores_ultra: {
        Row: {
          atualizado: string | null
          componentes: Json | null
          loteria: string
          numero: number
          score: number
        }
        ComputedFields: never
        Insert: {
          atualizado?: string | null
          componentes?: Json | null
          loteria: string
          numero: number
          score?: number
        }
        Update: {
          atualizado?: string | null
          componentes?: Json | null
          loteria?: string
          numero?: number
          score?: number
        }
        Relationships: []
      }
      titan_backtest_run_logs: {
        Row: {
          contexto: Json | null
          created_at: string
          duracao_ms: number | null
          id: string
          mensagem: string
          nivel: string
          run_id: string | null
          schedule_id: string | null
          tentativa: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contexto?: Json | null
          created_at?: string
          duracao_ms?: number | null
          id?: string
          mensagem: string
          nivel?: string
          run_id?: string | null
          schedule_id?: string | null
          tentativa?: number | null
          user_id?: string
        }
        Update: {
          contexto?: Json | null
          created_at?: string
          duracao_ms?: number | null
          id?: string
          mensagem?: string
          nivel?: string
          run_id?: string | null
          schedule_id?: string | null
          tentativa?: number | null
          user_id?: string
        }
        Relationships: []
      }
      titan_backtest_runs: {
        Row: {
          acertos_total: number
          algoritmo: string
          amostras: number
          brier_score: number
          calibracao: NonNullable<Json>
          ci_high: number
          ci_low: number
          created_at: string
          faixa_acertos: NonNullable<Json>
          garantia_nivel: string
          hit_rate: number
          ia_engine: string
          id: string
          loteria: string
          observacoes: string | null
          parametros: NonNullable<Json>
          precisao: number
          risk_level: string
          roi_simulado: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acertos_total?: number
          algoritmo: string
          amostras?: number
          brier_score?: number
          calibracao?: NonNullable<Json>
          ci_high?: number
          ci_low?: number
          created_at?: string
          faixa_acertos?: NonNullable<Json>
          garantia_nivel?: string
          hit_rate?: number
          ia_engine: string
          id?: string
          loteria: string
          observacoes?: string | null
          parametros?: NonNullable<Json>
          precisao?: number
          risk_level?: string
          roi_simulado?: number
          user_id?: string
        }
        Update: {
          acertos_total?: number
          algoritmo?: string
          amostras?: number
          brier_score?: number
          calibracao?: NonNullable<Json>
          ci_high?: number
          ci_low?: number
          created_at?: string
          faixa_acertos?: NonNullable<Json>
          garantia_nivel?: string
          hit_rate?: number
          ia_engine?: string
          id?: string
          loteria?: string
          observacoes?: string | null
          parametros?: NonNullable<Json>
          precisao?: number
          risk_level?: string
          roi_simulado?: number
          user_id?: string
        }
        Relationships: []
      }
      titan_backtest_schedules: {
        Row: {
          algoritmos: string[]
          ativo: boolean
          created_at: string
          execucoes_total: number
          ia_engine: string
          id: string
          interval_hours: number
          loterias: string[]
          max_samples: number
          nome: string
          proxima_execucao: string
          ultima_execucao: string | null
          ultimo_resumo: Json | null
          ultimo_status: string | null
          updated_at: string
          user_id: string
          window_size: number
        }
        ComputedFields: never
        Insert: {
          algoritmos?: string[]
          ativo?: boolean
          created_at?: string
          execucoes_total?: number
          ia_engine?: string
          id?: string
          interval_hours?: number
          loterias?: string[]
          max_samples?: number
          nome?: string
          proxima_execucao?: string
          ultima_execucao?: string | null
          ultimo_resumo?: Json | null
          ultimo_status?: string | null
          updated_at?: string
          user_id: string
          window_size?: number
        }
        Update: {
          algoritmos?: string[]
          ativo?: boolean
          created_at?: string
          execucoes_total?: number
          ia_engine?: string
          id?: string
          interval_hours?: number
          loterias?: string[]
          max_samples?: number
          nome?: string
          proxima_execucao?: string
          ultima_execucao?: string | null
          ultimo_resumo?: Json | null
          ultimo_status?: string | null
          updated_at?: string
          user_id?: string
          window_size?: number
        }
        Relationships: []
      }
      titan_calibration_runs: {
        Row: {
          algoritmo: string
          amostras: number | null
          backtest_run_id: string | null
          brier_post: number | null
          brier_pre: number | null
          ci95: Json | null
          ci99: Json | null
          created_at: string
          ece: number | null
          id: string
          loteria: string
          metodo: string
          parametros: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          algoritmo: string
          amostras?: number | null
          backtest_run_id?: string | null
          brier_post?: number | null
          brier_pre?: number | null
          ci95?: Json | null
          ci99?: Json | null
          created_at?: string
          ece?: number | null
          id?: string
          loteria: string
          metodo: string
          parametros?: Json | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          algoritmo?: string
          amostras?: number | null
          backtest_run_id?: string | null
          brier_post?: number | null
          brier_pre?: number | null
          ci95?: Json | null
          ci99?: Json | null
          created_at?: string
          ece?: number | null
          id?: string
          loteria?: string
          metodo?: string
          parametros?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      verificacoes_sorteio: {
        Row: {
          acertos_s1: number
          acertos_s2: number | null
          acertos_total: number
          aposta_id: string | null
          concurso: number
          data_sorteio: string
          dentro_padrao: boolean | null
          faixa_s1: string | null
          faixa_s2: string | null
          hora_sorteio: string | null
          id: string
          lancado_financeiro: boolean | null
          loteria: string
          mes_acertou: boolean | null
          mes_sorte: string | null
          numeros_apostados: number[]
          numeros_apostados2: number[] | null
          numeros_sorteados: number[]
          numeros_sorteio2: number[] | null
          premiado: boolean | null
          raw_api: Json | null
          time_acertou: boolean | null
          time_coracao: string | null
          trevos_acertados: number | null
          trevos_sorteados: number[] | null
          user_id: string
          valor_s1: number | null
          valor_s2: number | null
          valor_total: number | null
          verificado_em: string | null
        }
        ComputedFields: never
        Insert: {
          acertos_s1?: number
          acertos_s2?: number | null
          acertos_total?: number
          aposta_id?: string | null
          concurso: number
          data_sorteio: string
          dentro_padrao?: boolean | null
          faixa_s1?: string | null
          faixa_s2?: string | null
          hora_sorteio?: string | null
          id?: string
          lancado_financeiro?: boolean | null
          loteria: string
          mes_acertou?: boolean | null
          mes_sorte?: string | null
          numeros_apostados?: number[]
          numeros_apostados2?: number[] | null
          numeros_sorteados?: number[]
          numeros_sorteio2?: number[] | null
          premiado?: boolean | null
          raw_api?: Json | null
          time_acertou?: boolean | null
          time_coracao?: string | null
          trevos_acertados?: number | null
          trevos_sorteados?: number[] | null
          user_id: string
          valor_s1?: number | null
          valor_s2?: number | null
          valor_total?: number | null
          verificado_em?: string | null
        }
        Update: {
          acertos_s1?: number
          acertos_s2?: number | null
          acertos_total?: number
          aposta_id?: string | null
          concurso?: number
          data_sorteio?: string
          dentro_padrao?: boolean | null
          faixa_s1?: string | null
          faixa_s2?: string | null
          hora_sorteio?: string | null
          id?: string
          lancado_financeiro?: boolean | null
          loteria?: string
          mes_acertou?: boolean | null
          mes_sorte?: string | null
          numeros_apostados?: number[]
          numeros_apostados2?: number[] | null
          numeros_sorteados?: number[]
          numeros_sorteio2?: number[] | null
          premiado?: boolean | null
          raw_api?: Json | null
          time_acertou?: boolean | null
          time_coracao?: string | null
          trevos_acertados?: number | null
          trevos_sorteados?: number[] | null
          user_id?: string
          valor_s1?: number | null
          valor_s2?: number | null
          valor_total?: number | null
          verificado_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "verificacoes_sorteio_aposta_id_fkey"
            columns: ["aposta_id"]
            isOneToOne: false
            referencedRelation: "apostas_confirmadas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      vw_dashboard_loterias: {
        Row: {
          com_acertos: number | null
          loteria: string | null
          media_pontos: number | null
          total_apostas: number | null
          total_premio_liquido: number | null
          user_id: string | null
          verificadas: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_financeiro_resumo: {
        Row: {
          a_receber: number | null
          ja_recebido: number | null
          loteria: string | null
          media_acertos: number | null
          total_acertos: number | null
          total_bruto: number | null
          total_liquido: number | null
          total_premiadas: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      conferir_pelo_dia: {
        Args: { p_data?: string; p_loteria: string }
        Returns: {
          acumulado: boolean
          concurso: number
          data_sorteio: string
          numeros: number[]
          raw_response: Json
        }[]
      }
      confirmar_aposta_ia: { Args: { p_aposta_id: string }; Returns: boolean }
      inserir_aposta_ia:
        | {
            Args: {
              p_criterios?: Json
              p_dominancia?: number
              p_loteria: string
              p_numeros: number[]
              p_precisao?: number
            }
            Returns: string
          }
        | {
            Args: {
              p_colunas_supersete?: Json
              p_criterios?: Json
              p_dominancia?: number
              p_loteria: string
              p_mes_da_sorte?: string
              p_numeros: number[]
              p_numeros_invertido?: number[]
              p_precisao?: number
              p_score_qualidade?: number
              p_time_timemania?: string
              p_tipo_jogo?: string
              p_trevos?: number[]
            }
            Returns: string
          }
      limpar_dedupe_expirado: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      registrar_conferencia_oficial: {
        Args: { p_aposta_id: string; p_resultado: Json }
        Returns: boolean
      }
      resumo_desempenho_loterias: {
        Args: Record<PropertyKey, never>
        Returns: {
          conferidas: number
          loteria: string
          media_acertos: number
          pendentes: number
          percentual_acertos: number
          premiadas: number
          premios: number
          total: number
        }[]
      }
      resumo_execucoes_noturnas: {
        Args: { p_dia: string }
        Returns: {
          conferidas: number
          duracao_ms: number
          execucoes: number
          falhas: number
        }[]
      }
      salvar_jogo_diario: {
        Args: {
          p_dia: string
          p_jogo: Json
          p_loteria: string
          p_user_id: string
        }
        Returns: string
      }
      tem_sorteio_hoje: { Args: { p_loteria: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
